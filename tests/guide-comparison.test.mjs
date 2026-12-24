import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Normalised: a CRLF checkout (core.autocrlf=true on Windows) otherwise breaks the
// literal newline searched for below, and indexOf returns -1.
const html = readFileSync(new URL('../app/index.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const script = html.split('<script>').at(-1).split('</script>')[0];
new Function(script);
const compare = new Function(
  script.slice(script.indexOf('const esc ='), script.indexOf('const btn =')) +
  script.slice(script.indexOf('function guideChanges('), script.indexOf('const savedViews')) +
  'return guideChanges;'
)();

const topic = (title, conclusion = 'Explanation', source = 'Slides p.12') =>
  `## ${title}\n\n${conclusion}\n\nSource: ${source}\n\nReviewed by: A`;

// #33 puts a disagreement line between the conclusion and Source, so the split below
// still ends a topic on Source + Reviewed by. These two features are coupled by that
// literal, and nothing tested them together until this test.
const flaggedTopic = (title, names, conclusion = 'Explanation', source = 'Slides p.12') =>
  `## ${title}\n\n${conclusion}\n\nDisagreement flagged by: ${names}\n\nSource: ${source}\n\nReviewed by: A`;

test('highlights a one-digit source change and keeps the conclusion heading under its topic', () => {
  const old = topic('SQL', 'Join\n\n## Edge cases\n\nKeep unmatched rows.');
  const unchanged = topic('Unchanged');
  const diff = compare(old + '\n\n' + unchanged, old.replace('p.12', 'p.13') + '\n\n' + unchanged);
  assert.match(diff, /<pre>## SQL[\s\S]*?## Edge cases[\s\S]*?p\.1<mark>2<\/mark>/);
  assert.match(diff, /p\.1<mark>3<\/mark>/);
  assert.doesNotMatch(diff, /Unchanged/);
});

test('reordering alone does not flag edits', () => {
  const a = topic('A');
  const b = topic('B');
  assert.match(compare(a + '\n\n' + b, b + '\n\n' + a), /內容相同/);
});

test('duplicate sections count separately and raw tags stay text', () => {
  const x = topic('X');
  const diff = compare(x + '\n\n' + x, x + '\n\n' + topic('<img>'));
  assert.equal(diff.match(/## X/g).length, 1);
  assert.match(diff, /&lt;img&gt;/);
  assert.doesNotMatch(diff, /<img>/);
});

test('opening an older comparison uses its own predecessor and renders once', () => {
  const start = script.indexOf("$('#list').addEventListener(\n        'toggle'");
  const end = script.indexOf("$('#add').onclick", start);
  let handler;
  const list = { addEventListener: (_, fn) => { handler = fn; } };
  const board = { publications: [3, 2, 1].map(id => ({ id, guide: '## Version ' + id })) };
  new Function('$', 'board', 'guideChanges', script.slice(start, end))(() => list, board, compare);
  const body = { hasChildNodes() { return Boolean(this.innerHTML); } };
  const target = { open: false, dataset: { compare: '2' }, querySelector: () => body };
  handler({ target });
  assert.equal(body.innerHTML, undefined);
  target.open = true;
  handler({ target });
  assert.match(body.innerHTML, /Version 1/);
  assert.match(body.innerHTML, /Version 2/);
  assert.doesNotMatch(body.innerHTML, /Version 3/);
  const rendered = body.innerHTML;
  handler({ target });
  assert.equal(body.innerHTML, rendered);
});

test('a guide carrying #33 disagreement lines still splits into topics', () => {
  const changed = flaggedTopic('SQL', 'Carol');
  const steady = flaggedTopic('Keys', 'Dave');
  const diff = compare(
    changed + '\n\n' + steady,
    changed.replace('p.12', 'p.13') + '\n\n' + steady,
  );
  assert.match(diff, /## SQL/);
  assert.doesNotMatch(diff, /Keys/);          // the unchanged flagged topic cancels out
  assert.doesNotMatch(diff, /## SQL[\s\S]*## Keys/);  // and the two did not merge into one section
});

test('withdrawing a disagreement shows up as a change', () => {
  const steady = topic('Keys');
  const diff = compare(
    flaggedTopic('SQL', 'Carol') + '\n\n' + steady,
    topic('SQL') + '\n\n' + steady,
  );
  assert.match(diff, /Disagreement flagged by/);
  assert.doesNotMatch(diff, /Keys/);
});
