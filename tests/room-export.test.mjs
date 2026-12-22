import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync(new URL('../app/index.html', import.meta.url), 'utf8');
const start = html.indexOf('function roomSnapshot(');
const end = html.indexOf('function download(', start);
assert.ok(start >= 0 && end > start);
const roomSnapshot = new Function(html.slice(start, end) + 'return roomSnapshot;')();

test('the serialized room export omits the invitation code', () => {
  const code = '827364501926';
  const state = {
    room: code,
    revision: 4,
    name: 'Study group',
    members: [{ id: 'member-1', name: 'Alice' }],
    topics: [{ id: 1, room: code, title: 'Joins' }],
    publications: [{ id: 1, room: code, guide: '## Joins' }],
    events: [{ id: 1, action: 'publish', actor: 'Alice' }],
  };

  const json = JSON.stringify(roomSnapshot(state));
  assert.ok(!json.includes(code), 'the invitation code must not appear anywhere in the export');

  const exported = JSON.parse(json);
  assert.deepEqual(exported.members, ['Alice']);
  assert.deepEqual(exported.topics, [{ id: 1, title: 'Joins' }]);
  assert.deepEqual(exported.publications, [{ id: 1, guide: '## Joins' }]);
  assert.deepEqual(exported.events, state.events);
});
