// Run on a disposable local server with Playwright installed. Creates a new synthetic room.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fixture = require('./fixtures/simulated-courses.json');

async function exercise(port) {
  assert(/^\d+$/.test(port), 'Supply a local server port');
  const base = 'http://127.0.0.1:' + port;
  let board;
  async function post(action, actor, extra = {}) {
    const member = board?.members.find(m => m.name === actor)?.id;
    const response = await fetch(base + '/api/' + action + '?room=' + (board?.room || 1), {
      method: 'POST', redirect: 'error', headers: { 'Content-Type': 'application/json', Origin: base },
      body: JSON.stringify({ actor, member, ...extra }),
    });
    board = await response.json();
    assert(response.ok, board.error);
  }
  await post('create', '小禾', { name: fixture.name });
  for (const author of ['阿哲', '小雨']) await post('join', author);
  for (const t of fixture.topics) {
    await post('topics', t.owner, { title: t.title });
    const ref = () => ({ topic: board.topics.at(-1).id, version: board.topics.at(-1).version });
    for (const { author, ...note } of t.notes) await post('notes', author, { ...ref(), ...note });
    await post('owner', t.owner, { ...ref(), owner: t.owner });
    if (t.resolution) await post('resolve', t.owner, { ...ref(), resolution: t.resolution, source: t.source });
  }
  assert.deepEqual(board.topics.map(t => t.notes.length), [20, 20, 20]);
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  const errors = [];
  try {
    async function join(actor, width) {
      const context = await browser.newContext({ viewport: { width, height: 844 } });
      const p = await context.newPage();
      p.setDefaultTimeout(6500);
      p.on('pageerror', e => errors.push(e.message));
      p.on('dialog', d => d.accept());
      await p.goto(base + '/#' + board.room);
      await p.click('#identity button');
      await p.fill('[data-api=join] [name=actor]', actor);
      await p.click('[data-api=join] button');
      await p.waitForSelector('#modal', { state: 'hidden' });
      await p.locator('button.grid').first().click();
      return p;
    }
    const pages = await Promise.all([join('小禾', 1280), join('阿哲', 390)]);
    const [a, b] = pages;
    // Hold both requests until the same topic version is on the wire.
    let pending = 0, release;
    const gate = new Promise(resolve => { release = resolve; });
    const submit = '[data-api=notes] button.primary';
    const input = '[data-api=notes] textarea';
    const drafts = ['固定兩班人數再比較平均分數。', '補充第二次到考人數作為權重。'];
    const statuses = await Promise.all(pages.map(async (p, i) => {
      await p.fill(input, drafts[i]);
      await p.route('**/api/notes?*', async route => {
        if (++pending === 2) release();
        await gate;
        await route.continue();
      }, { times: 1 });
      const response = p.waitForResponse('**/api/notes?*');
      await p.click(submit);
      return (await response).status();
    }));
    assert.deepEqual([...statuses].sort(), [200, 400]);
    const rejected = statuses.indexOf(400);
    const retry = pages[rejected];
    await retry.click('[data-do=latest]');
    await retry.waitForSelector('[data-do=latest]', { state: 'hidden' });
    assert.equal(await retry.inputValue(input), drafts[rejected]);
    await retry.click(submit);
    await retry.waitForSelector('#detail article:nth-of-type(22)');
    const other = pages[1 - rejected];
    await other.click('[data-do=latest]');
    await other.waitForSelector('#detail article:nth-of-type(22)');
    console.log('Stale write blocked and both drafts saved after review');
    await a.click('[data-do=compare]');
    const selects = a.locator('#comparison select');
    await selects.first().selectOption('17');
    await selects.last().selectOption('19');
    await a.fill('[name=resolution]', '到考人數不同，應按人數加權。');
    await a.fill('[name=source]', '兩次到考表');
    await b.fill(input, '再確認加權後的第二次平均是 70 分。');
    await b.click(submit);
    await a.click('[data-do=latest]');
    await a.waitForSelector('[data-do=latest]', { state: 'hidden' });
    assert.equal(await a.inputValue('[name=source]'), '兩次到考表');
    assert.equal(await a.inputValue('[name=resolution]'), '到考人數不同，應按人數加權。');
    assert(await a.locator('#comparison').isVisible(), 'Comparison closed after sync');
    assert.deepEqual(await selects.evaluateAll(els => els.map(el => el.value)), ['17', '19']);
    assert.match(await selects.last().locator('option').last().textContent(), /更新.*再確認加權/);
    await selects.last().selectOption('22');
    assert.match(await a.locator('.passage').last().innerText(), /70 分/);

    // A has a private resolution draft. B takes ownership, then assigns it back.
    const expected = ['到考人數不同，應按人數加權。', '兩次到考表'];
    const key = await a.locator('[data-api=resolve]').getAttribute('data-draft');
    async function reassign(owner) {
      await b.selectOption('[data-api=owner] select', owner);
      const response = b.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/api/owner?'));
      await b.click('[data-api=owner] button');
      assert.equal((await response).status(), 200);
      await a.click('[data-do=latest]');
      await a.waitForSelector('[data-do=latest]', { state: 'hidden' });
      assert(await a.locator('#comparison').isVisible());
      assert.equal(await a.inputValue('[data-api=owner] select'), owner);
    }
    await reassign('阿哲');
    assert.equal(await a.locator('[data-api=resolve], [data-do=review]').count(), 0);
    const draft = await a.evaluate(k => JSON.parse(sessionStorage.getItem(k))?.values, key);
    assert.deepEqual([draft?.resolution, draft?.source], expected);
    assert.equal(await b.inputValue('[name=resolution]'), '');
    assert.equal(await b.inputValue('[name=source]'), '');
    await reassign('小禾');
    assert.deepEqual([await a.inputValue('[name=resolution]'), await a.inputValue('[name=source]')], expected);
    assert(await a.isEnabled('[data-api=resolve] button.primary'));
    console.log('Changing owners removed submission, kept both fields private and restored them on return');
    await a.click('[data-api=resolve] button.primary');
    await a.waitForSelector('#detail .status:text("已確認")');
    await a.click('#detail .close');
    assert(await a.isDisabled('#publish'), 'Economics still needs review');
    await b.click('#detail .close');
    await b.locator('button.grid').filter({ hasText: '個體經濟學' }).click();
    await b.click('[data-do=compare]');
    assert(await b.locator('#detail').evaluate(el => el.scrollWidth <= el.clientWidth));
    await b.fill('[name=resolution]', '比較淨效益，家教多 70 元。');
    await b.fill('[name=source]', '原題票價與交通費');
    await b.click('[data-api=resolve] button.primary');
    await b.waitForSelector('#detail .status:text("已確認")');
    await b.click('#detail .close');
    await a.click('#refresh');
    await a.click('#publish');
    const guide = await a.locator('.guide').first().innerText();
    assert.match(guide, /按人數加權/);
    assert.match(guide, /03B/);
    assert.match(guide, /家教多 70 元/);
    const result = await (await fetch(base + '/api/board?room=' + board.room)).json();
    assert.equal(result.publications.length, 1);
    const groups = a.locator('.guide .evidence');
    assert.equal(await groups.count(), 3);
    assert.equal(await groups.locator('article').count(), 0);
    const first = groups.first();
    await first.locator('details:not([data-disputes]) summary').click();
    await first.locator('article').first().waitFor();
    assert.equal(await first.locator('article').count(), 23);
    const disputes = first.locator('[data-disputes]');
    await disputes.locator('summary').click();
    await disputes.locator('article').first().waitFor();
    assert.equal(await disputes.locator('article').count(),
      result.topics[0].notes.filter(n => n.disputed).length);
    for (const text of drafts)
      assert.equal(result.topics[0].notes.filter(n => n.explanation === text).length, 1);
    assert.deepEqual(result.topics.map(t => t.notes.length), [23, 20, 20]);
    assert.deepEqual(errors, []);
    console.log('Comparison restored, updated note reviewed, three topics published once');
  } finally {
    await browser.close();
  }
}
exercise(process.argv[2]).catch(e => { console.error(e); process.exitCode = 1; });
