import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../app/index.html', import.meta.url), 'utf8');
const script = html.split('<script>').at(-1).split('</script>')[0];
new Function(script);
const compare = new Function(
  script.slice(script.indexOf('const esc ='), script.indexOf('const btn =')) +
  script.slice(script.indexOf('function guideChanges('), script.indexOf('const savedViews')) +
  'return guideChanges;'
)();

test('changed sources show both versions and skip untouched sections', () => {
  const old = '## SQL\n\njoin\n\nSource: A\n\nReviewed by: B\n\n## Unchanged';
  const diff = compare(old, old.replace('Source: A', 'Source: C'));
  assert.match(diff, /Source: A/);
  assert.match(diff, /Source: C/);
  assert.doesNotMatch(diff, /Unchanged/);
});

test('reordering alone does not flag edits', () => {
  assert.match(compare('## A\n\n## B', '## B\n\n## A'), /內容相同/);
});

test('duplicate sections count separately and raw tags stay text', () => {
  const diff = compare('## X\n\n## X', '## X\n\n## <img>');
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
