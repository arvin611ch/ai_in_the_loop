import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import { fileURLToPath } from 'node:url';
const sqlite = Number(process.versions.node.split('.')[0]) >= 23;
test('migrate inline, stale batch, rollback and retry without mixed chunks', { skip: !sqlite }, async () => {
  const { adapter } = await import('./adapter.mjs');
  const DB = adapter(fileURLToPath(new URL('../drizzle', import.meta.url)));
  const call = (action, data) =>
    worker.fetch(
      new Request(
        'https://localhost/api/' + action,
        data ? { method: 'POST', body: JSON.stringify({ actor: 'A', ...data }) } : {},
      ),
      { DB },
    );
  const post = () => call('topics', { title: 'extra' });
  const original = {
    topics: [
      {
        id: 1,
        version: 0,
        title: '交易',
        notes: Array.from({ length: 60 }, (_, i) => ({
          id: i + 1,
          author: 'A',
          explanation: '😀中'.repeat(3400),
        })),
      },
    ],
    publications: [],
  };
  DB.db.prepare('INSERT INTO study_board VALUES (1,7,?)').run(JSON.stringify(original));
  const run = DB.batch;
  let stale;
  DB.batch = (cmd) => {
    stale = cmd;
    return run(cmd);
  };
  assert.equal((await post()).status, 200);
  assert.ok(DB.db.prepare('SELECT count(*) n FROM study_board_parts').get().n > 1);
  DB.batch = run;
  const read = async () => (await call('board')).json();
  const saved = await read();
  assert.deepEqual(saved.topics[0].notes, original.topics[0].notes);
  assert.equal(saved.revision, 8);
  assert.equal(run(stale).at(-1).meta.changes, 0);
  assert.deepEqual(await read(), saved);
  DB.batch = (cmd) =>
    run([
      ...cmd.slice(0, -1),
      {
        run() {
          throw Error('test abort');
        },
      },
    ]);
  const old = console.error;
  try {
    console.error = () => {};
    assert.equal((await post()).status, 503);
  } finally {
    console.error = old;
    DB.batch = run;
  }
  assert.deepEqual(await read(), saved);
  await Promise.all([post(), post()]);
  const result = await read();
  assert.equal(result.revision, 10);
  assert.equal(result.topics.length, 4);
  assert.deepEqual(result.topics[0].notes, original.topics[0].notes);
  DB.db.close();
});
test(
  'simultaneous publishers share one version and reads reflect committed changes',
  { skip: !sqlite },
  async () => {
    const { adapter } = await import('./adapter.mjs');
    const DB = adapter(fileURLToPath(new URL('../drizzle', import.meta.url)));
    const base = 'https://localhost/api/';
    const s = {
      topics: [{ id: 1, title: 'Review', notes: [], resolution: 'Checked', resolver: 'A' }],
      publications: [],
    };
    DB.db.prepare('INSERT INTO study_board VALUES (1,0,?)').run(JSON.stringify(s));
    const get = async () => (await worker.fetch(new Request(base + 'board'), { DB })).json();
    assert.equal((await get()).publications.length, 0);
    const publish = () =>
      worker.fetch(new Request(base + 'publish', { method: 'POST', body: JSON.stringify({ actor: 'A' }) }), {
        DB,
      });
    const pair = await Promise.all([publish(), publish()]);
    for (const reply of pair) assert.equal(reply.status, 200);
    const result = await get();
    assert.equal(result.publications.length, 1);
    assert.equal(result.events.length, 1);
    assert.equal(result.revision, 1);
    assert.deepEqual(await get(), result);
    DB.db.prepare('UPDATE study_board SET data=? WHERE id=1').run(JSON.stringify(s));
    assert.equal((await get()).publications.length, 0);
    DB.db.close();
  },
);
