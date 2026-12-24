import { webcrypto } from 'node:crypto';
// Node 18 does not expose the Worker Web Crypto global by default.
globalThis.crypto ??= webcrypto;
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker, { guideText, mutate, view } from '../worker/index.js';

const fresh = () => ({ topics: [], publications: [] });
function act(s, action, data = {}) {
  return mutate(s, action, { actor: 'Alice', topic: 1, version: s.topics[0]?.version, ...data });
}
function note(s, actor = 'Alice', extra = {}) {
  return act(s, 'notes', { actor, explanation: 'Test notes', confidence: 'high', disputed: false, ...extra });
}
function ready() {
  const s = fresh();
  act(s, 'topics', { title: 'Transactions' });
  note(s);
  note(s, 'Bob');
  act(s, 'owner', { owner: 'Bob' });
  act(s, 'resolve', {
    actor: 'Bob',
    resolution: 'Verified against lecture notes',
    source: 'Week 5 slides, p. 12',
  });
  return s;
}
test('confidence and dispute states never auto-agree', () => {
  const s = fresh();
  act(s, 'topics', { title: 'SQL' });
  assert.equal(view(s).topics[0].status, 'not covered');
  note(s);
  assert.equal(view(s).topics[0].status, 'needs review');
  note(s, 'Bob', { confidence: 'low' });
  assert.equal(view(s).topics[0].status, 'low confidence');
  note(s, 'Bob', { disputed: true });
  assert.equal(view(s).topics[0].status, 'disputed');
});
test('owner and two distinct note authors required', () => {
  const s = fresh();
  act(s, 'topics', { title: 'SQL' });
  note(s);
  act(s, 'owner', { owner: 'Alice' });
  assert.throws(() => act(s, 'resolve', { resolution: 'No second author', source: 'Slides' }));
  note(s, 'Bob');
  act(s, 'owner', { owner: 'Bob' });
  assert.throws(() => act(s, 'resolve', { resolution: 'Wrong reviewer', source: 'Slides' }));
  act(s, 'resolve', { actor: 'Bob', resolution: 'Agreed after checking', source: 'Slides' });
  assert.equal(view(s).topics[0].status, 'agreed');
});
test('publication snapshot survives reopened discussion', () => {
  const s = ready();
  act(s, 'publish');
  const guide = s.publications[0].guide;
  note(s, 'Alice', { disputed: true });
  assert.equal(view(s).topics[0].status, 'disputed');
  assert.throws(() => act(s, 'publish'));
  assert.equal(s.publications[0].guide, guide);
});
test('stale writes, blank fields and invalid data rejected', () => {
  const s = ready();
  assert.throws(() => act(s, 'owner', { owner: 'Alice', version: 0 }));
  assert.throws(() => act(s, 'topics', { title: ' ' }));
  assert.throws(() => act(s, 'publish', { actor: ' ' }));
  assert.throws(() => note(s, 'Bob', { confidence: 'invalid' }));
  assert.throws(() => note(s, 'Bob', { disputed: 1 }));
  assert.throws(() => mutate(s, 'topics', []));
});
test('next_step matches the Python order of requirements', () => {
  const s = fresh();
  act(s, 'topics', { title: 'SQL' });
  const step = () => view(s).topics[0].next_step;
  assert.equal(step(), 'add notes');
  note(s);
  assert.equal(step(), 'second contributor');
  note(s);
  assert.equal(step(), 'second contributor');
  note(s, 'Bob');
  assert.equal(step(), 'assign owner');
  act(s, 'owner', { owner: 'Carol' });
  assert.equal(step(), 'owner must add a note');
  act(s, 'owner', { owner: 'Bob' });
  assert.equal(step(), 'owner confirms');
  act(s, 'resolve', { actor: 'Bob', resolution: 'Checked against lecture notes', source: 'Slides' });
  assert.equal(step(), '');
  note(s, 'Alice', { disputed: true });
  assert.equal(step(), 'owner confirms');
  assert.equal(s.topics[0].next_step, undefined, 'next_step is derived in view(), not stored');
});
test('a resolution needs a source, which is published and cleared by new notes', () => {
  const s = fresh();
  act(s, 'topics', { title: 'SQL' });
  note(s);
  note(s, 'Bob');
  act(s, 'owner', { owner: 'Bob' });
  for (const source of [undefined, '', '   ', 'x'.repeat(501)])
    assert.throws(() => act(s, 'resolve', { actor: 'Bob', resolution: 'Agreed', source }), /source/);
  assert.equal(view(s).topics[0].status, 'needs review');
  act(s, 'resolve', { actor: 'Bob', resolution: 'Agreed', source: 'Week 5 slides, p. 12' });
  act(s, 'publish');
  assert.match(s.publications[0].guide, /Source: Week 5 slides, p\. 12/);
  note(s, 'Alice', { disputed: true });
  assert.deepEqual([s.topics[0].resolution, s.topics[0].source], ['', '']);
});
test('a stored board from before the source field still publishes', () => {
  const s = {
    topics: [
      {
        id: 1,
        title: 'Old',
        owner: 'Bob',
        resolution: 'Agreed earlier',
        resolver: 'Bob',
        version: 3,
        notes: [],
      },
    ],
    publications: [],
  };
  mutate(s, 'publish', { actor: 'Alice' });
  assert.match(s.publications[0].guide, /Source: \(not recorded\)/);
});
test('the guide names who flagged a disagreement, once per member', () => {
  const s = fresh();
  act(s, 'topics', { title: 'SQL' });
  note(s);
  note(s, 'Bob', { disputed: true });
  note(s, 'Carol', { disputed: true });
  note(s, 'Bob', { disputed: true });
  act(s, 'owner', { owner: 'Alice' });
  act(s, 'resolve', { resolution: 'Alice confirms her own answer.', source: 'Slides p. 14' });
  assert.equal(view(s).topics[0].status, 'agreed');
  act(s, 'publish');
  assert.equal(
    s.publications[0].guide,
    '## SQL\n\nAlice confirms her own answer.\n\n' +
      'Disagreement flagged by: Bob, Carol\n\nSource: Slides p. 14\n\nReviewed by: Alice',
  );
  const plain = ready();
  act(plain, 'publish');
  assert.doesNotMatch(plain.publications[0].guide, /Disagreement/);
});
test('a flag added or withdrawn after publishing changes the next guide', () => {
  const s = ready();
  act(s, 'publish');
  const first = s.publications[0].guide;
  const confirm = () =>
    act(s, 'resolve', { actor: 'Bob', resolution: 'Verified against lecture notes', source: 'Week 5 slides, p. 12' });
  const edit = (disputed) =>
    act(s, 'edit', { note: 1, explanation: 'Test notes', confidence: 'high', disputed });
  edit(true);
  confirm();
  assert.equal(act(s, 'publish').duplicate, undefined);
  assert.equal(
    s.publications[0].guide,
    first.replace('\n\nSource:', '\n\nDisagreement flagged by: Alice\n\nSource:'),
  );
  edit(false);
  confirm();
  act(s, 'publish');
  assert.equal(s.publications[0].guide, first);
  assert.equal(s.publications.length, 3);
});
test('guide_current tells the page when publishing would repeat, and is not stored', () => {
  const s = fresh();
  act(s, 'topics', { title: 'Transactions' });
  const current = () => view(s).guide_current;
  assert.equal(current(), false);
  note(s);
  note(s, 'Bob');
  act(s, 'owner', { owner: 'Bob' });
  const confirm = () =>
    act(s, 'resolve', { actor: 'Bob', resolution: 'Verified against lecture notes', source: 'Slides' });
  confirm();
  assert.equal(current(), false, 'agreed, but no guide yet');
  act(s, 'publish');
  assert.equal(current(), true);
  assert.equal(act(s, 'publish').duplicate, true, 'the server agrees with its own flag');
  note(s, 'Alice', { disputed: true });
  assert.equal(current(), false, 'reopened');
  confirm();
  assert.equal(current(), false, 'same conclusion, but the guide now names Alice');
  act(s, 'publish');
  assert.equal(current(), true);
  mutate(s, 'topics', { actor: 'Alice', title: 'Isolation' });
  assert.equal(current(), false, 'a new uncovered topic');
  assert.equal(s.guide_current, undefined, 'derived in view(), not stored');
  // A stored value cannot override the derived one.
  assert.equal(view({ ...s, guide_current: true }).guide_current, false);
});
test('the guide matches the fixture shared with the Python server', () => {
  const golden = JSON.parse(
    readFileSync(new URL('../../../tests/fixtures/guide-golden.json', import.meta.url), 'utf8'),
  );
  const s = fresh();
  for (const wanted of golden.topics) {
    mutate(s, 'topics', { actor: 'Alice', title: wanted.title });
    const on = (action, actor, extra) => {
      const t = s.topics.at(-1);
      mutate(s, action, { actor, topic: t.id, version: t.version, ...extra });
    };
    for (const n of wanted.notes) on('notes', n.author, n);
    on('owner', wanted.owner, { owner: wanted.owner });
    on('resolve', wanted.owner, { resolution: wanted.resolution, source: wanted.source });
  }
  mutate(s, 'publish', { actor: 'Alice' });
  assert.equal(s.publications[0].guide, golden.guide);
});
test('a stored topic without a source matches the fixture shared with the Python server', () => {
  // Confirming requires a source, so no replayed step can produce an empty one. The wording
  // for it is pinned here, on the same stored topic and expected text the Python test reads.
  const { stored } = JSON.parse(
    readFileSync(new URL('../../../tests/fixtures/guide-golden.json', import.meta.url), 'utf8'),
  );
  assert.equal(guideText(stored.topics), stored.guide);
  assert.match(stored.guide, /Source: \(not recorded\)/);
});
class MemoryD1 {
  row = null;
  withSession() {
    return this;
  }
  prepare(sql) {
    const db = this;
    let values = [];
    return {
      bind(...args) {
        values = args;
        return this;
      },
      async first() {
        return structuredClone(db.row);
      },
      async run() {
        if (sql.startsWith('INSERT')) {
          db.row ??= { revision: 0, data: values[0] };
          return { meta: { changes: 0 } };
        }
        if (db.row.revision !== values[1]) return { meta: { changes: 0 } };
        db.row = { revision: db.row.revision + 1, data: values[0] };
        return { meta: { changes: 1 } };
      },
    };
  }
}
function req(path, body, origin = 'https://xiaoce.me') {
  return new Request('https://backend.example' + path, {
    method: body ? 'POST' : 'GET',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}
test('separate HTTP clients share persistent state', async () => {
  const env = { DB: new MemoryD1() };
  const r = await worker.fetch(req('/api/topics', { actor: 'Alice', title: 'SQL' }), env);
  assert.equal(r.status, 200);
  const b = await worker.fetch(req('/api/board'), env);
  assert.equal((await b.json()).topics[0].title, 'SQL');
  assert.equal(b.headers.get('Access-Control-Allow-Origin'), 'https://xiaoce.me');
});
test('concurrent HTTP topic creates are retained through CAS retry', async () => {
  const env = { DB: new MemoryD1() };
  const rs = await Promise.all(
    ['A', 'B'].map((title) => worker.fetch(req('/api/topics', { actor: 'Alice', title }), env)),
  );
  assert.ok(rs.every((r) => r.status === 200));
  const r = await worker.fetch(req('/api/board'), env);
  assert.equal((await r.json()).topics.length, 2);
});
test('CORS preflight, malformed body and unknown paths', async () => {
  const env = { DB: new MemoryD1() };
  assert.equal((await worker.fetch(req('/api/board', null, 'https://unrelated.example'), env)).status, 403);
  assert.equal(
    (
      await worker.fetch(
        new Request('https://backend.example/api/board', {
          method: 'OPTIONS',
          headers: { Origin: 'https://xiaoce.me' },
        }),
        env,
      )
    ).status,
    204,
  );
  assert.equal((await worker.fetch(req('/api/topics', []), env)).status, 400);
  assert.equal((await worker.fetch(req('/api/missing'), env)).status, 404);
  assert.equal(
    (
      await worker.fetch(
        new Request('https://backend.example/api/topics', { method: 'POST', body: '{' }),
        env,
      )
    ).status,
    400,
  );
});

test('owner change and note edits reopen review without changing a snapshot', () => {
  const s = ready();
  act(s, 'publish');
  act(s, 'owner', { owner: 'Alice' });
  assert.equal(s.topics[0].resolution, '');
  assert.throws(() => act(s, 'publish'));
  act(s, 'resolve', { resolution: 'Agreed', source: 'test' });
  const values = { note: 1, explanation: 'updated', confidence: 'low', disputed: true };
  assert.throws(() => act(s, 'edit', { ...values, actor: 'Bob' }));
  act(s, 'edit', values);
  assert.equal(view(s).topics[0].status, 'disputed');
  assert.equal(s.events[0].disputed, 1);
  act(s, 'rename', { title: 'New' });
  assert.doesNotMatch(s.publications[0].guide, /New/);
  assert.throws(() => act(s, 'remove'));
});

test('empty topics can only be removed by their creator and ids are not recycled', () => {
  const s = fresh();
  act(s, 'topics', { title: 'Typo' });
  assert.throws(() => act(s, 'remove', { actor: 'Bob' }));
  act(s, 'remove');
  act(s, 'topics', { title: 'SQL' });
  assert.equal(s.topics[0].id, 2);
});

test('room reads and writes use separate D1 rows', async () => {
  const rows = new Map();
  const env = {
    DB: {
      prepare(sql) {
        let args;
        return {
          bind(...a) {
            args = a;
            return this;
          },
          async first() {
            return rows.get(args[0]);
          },
          async run() {
            if (sql.startsWith('INSERT')) {
              const id = args.length === 1 ? 1 : args[0];
              if (rows.has(id)) return { meta: { changes: 0 } };
              rows.set(id, { revision: 0, data: args.at(-1) });
            } else {
              const [data, rev, id] = args;
              if (rows.get(id)?.revision !== rev) return { meta: { changes: 0 } };
              rows.set(id, { revision: rev + 1, data });
            }
            return { meta: { changes: 1 } };
          },
        };
      },
    },
  };
  const create = async () =>
    (await worker.fetch(req('/api/create', { actor: 'Alice', name: 'DB' }), env)).json();
  const a = await create(),
    b = await create();
  assert.ok(a.room && b.room && a.room !== b.room);
  const call = (r, action, body) => worker.fetch(req('/api/' + action + '?room=' + r, body), env);
  assert.equal((await call(a.room, 'topics', { actor: 'Alice', title: 'SQL' })).status, 400);
  assert.equal((await call(a.room, 'topics', { actor: 'Alice', member: 1, title: 'SQL' })).status, 200);
  assert.equal((await (await call(a.room, 'board')).json()).topics.length, 1);
  assert.equal((await (await call(b.room, 'board')).json()).topics.length, 0);
  assert.equal((await call('', 'board')).status, 400);
});
test('unchanged publication does not create an event or snapshot', () => {
  const state = ready();
  act(state, 'publish');
  const before = structuredClone(state);
  assert.equal(act(state, 'publish').duplicate, true);
  assert.deepEqual(state, before);
  act(state, 'resolve', { actor: 'Bob', resolution: 'Updated', source: 'new' });
  act(state, 'publish');
  assert.equal(state.publications.length, 2);
});
test('non-BMP characters count once', () => {
  const s = ready();
  note(s, 'Alice', { explanation: '😀'.repeat(8000) });
  assert.throws(() => note(s, 'Alice', { explanation: '😀'.repeat(8001) }));
});
test('room 1 is created once instead of written on every request', async () => {
  const env = { DB: new MemoryD1() };
  const inserts = [];
  const prepare = env.DB.prepare.bind(env.DB);
  env.DB.prepare = (sql) => {
    if (sql.startsWith('INSERT')) inserts.push(sql);
    return prepare(sql);
  };
  const first = await worker.fetch(req('/api/board'), env);
  assert.equal(first.status, 200);
  assert.equal((await first.json()).revision, 0);
  assert.equal(inserts.length, 1);
  assert.equal((await worker.fetch(req('/api/board'), env)).status, 200);
  assert.equal((await worker.fetch(req('/api/board?since=0'), env)).status, 200);
  assert.equal((await worker.fetch(req('/api/topics', { actor: 'Alice', title: 'SQL' }), env)).status, 200);
  assert.equal(inserts.length, 1);
});
test('view does not change the stored member list', () => {
  const s = ready();
  s.members = [{ id: 1, name: 'Alice' }];
  const members = view(s).members;
  assert.deepEqual(members.map((m) => m.name), ['Alice', 'Bob']);
  assert.deepEqual(s.members, [{ id: 1, name: 'Alice' }]);
});

test('a publication freezes notes and disputes even when the summary stays identical', () => {
  const s = ready();
  const { resolution, source } = s.topics[0];
  act(s, 'publish');
  const first = s.publications[0];
  act(s, 'edit', { note: 1, explanation: 'Changed', confidence: 'low', disputed: false });
  act(s, 'resolve', { actor: 'Bob', resolution, source });
  assert.equal(view(s).guide_current, false);
  act(s, 'publish');
  assert.equal(s.publications.length, 2);
  assert.equal(first.guide, s.publications[0].guide);
  assert.deepEqual(first.evidence[0].notes[0], {
    author: 'Alice', explanation: 'Test notes', confidence: 'high', disputed: false,
  });
  assert.equal(s.publications[0].evidence[0].notes[0].explanation, 'Changed');
  assert.equal(act(s, 'publish').duplicate, true);
  delete s.publications[0].evidence;
  act(s, 'publish');
  assert.equal(s.publications.length, 3);
  assert.equal(s.publications[1].evidence, undefined);
});
