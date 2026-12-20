// Read-only Playwright scenario. A local fixture exercises the real UI without changing any room.
async (p) => {
  const origin = new URL(p.url());
  if (!['127.0.0.1', 'localhost'].includes(origin.hostname)) throw Error('Local server only');
  const fixture = {
    room: 1, revision: 1, name: 'Navigation fixture', members: [], publications: [],
    events: Array.from({ length: 74 }, (_, i) => ({
      created: '2026-12-19 10:00:00', actor: i ? 'B' : 'Alice', title: 'SQL', action: 'notes',
    })),
    topics: Array.from({ length: 100 }, (_, i) => ({
      id: i + 1, title: i === 99 ? 'İstanbul SQL <b>100</b>' : 'Case ' + (i + 1),
      status: i % 2 ? 'disputed' : 'needs review', next_step: 'second contributor',
      owner: '', resolution: '', source: '', version: 1,
      notes: [{ id: 1, author: 'A', confidence: 'medium', explanation: 'Example '.repeat(200) + 'İstanbul SQL <img>' }],
    })),
  };
  const serve = route => route.fulfill({ json: route.request().url().includes('since=')
    ? { unchanged: true, revision: 1 } : fixture });
  const assert = (ok, message) => { if (!ok) throw Error(message); };
  const size = p.viewportSize();
  await p.route('**/api/board?*', serve);
  try {
    await p.goto(origin.origin);
    await p.waitForSelector('button.grid');
    for (const width of [1920, 2304, 2560]) {
      await p.setViewportSize({ width, height: width * 9 / 16 });
      assert(await p.evaluate(() => {
        const left = document.querySelector('aside').getBoundingClientRect().right;
        const right = document.documentElement.clientWidth;
        return ['header', '#overview', '#toolbar', 'button.grid'].every(selector => {
          const box = document.querySelector(selector).getBoundingClientRect();
          return Math.abs((box.left - left) - (right - box.right)) < 1;
        });
      }), 'Uneven board margins at ' + width + 'px');
    }
    for (const width of [1280, 761, 390, 320]) {
      await p.setViewportSize({ width, height: 844 });
      assert(await p.locator('button.grid').count() === 20, 'Unbounded topic list');
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow');
      await p.selectOption('#pageStart select', '5');
      assert((await p.innerText('button.grid')).includes('Case 81'), 'Wrong page');
      await p.fill('#search', 'sql');
      assert((await p.innerText('button.grid')).includes('<b>100</b>'), 'Title should lead');
      assert(await p.locator('strong mark').first().textContent() === 'SQL', 'Title highlight shifted');
      assert(await p.locator('.match mark').first().textContent() === 'SQL', 'Note highlight shifted');
      assert(await p.locator('.match mark').count() === 19, 'Missing matches');
      await p.selectOption('#scope', 'title');
      assert(await p.locator('button.grid').count() === 1, 'Scope ignored');
      assert(await p.locator('strong mark').textContent() === 'SQL', 'Title-only highlight shifted');
      await p.click('[data-do="view:events"]');
      await p.fill('#search', '');
      assert(await p.locator('#list article').count() === 20, 'Events not paginated');
      await p.fill('#search', 'Alice');
      assert(await p.locator('#list article').count() === 1, 'Actor filter ignored');
      await p.click('[data-do="view:board"]');
      assert(await p.inputValue('#search') === 'sql' && await p.inputValue('#scope') === 'title', 'Lost query');
      await p.selectOption('#scope', 'all');
      await p.fill('#search', '[.*');
      assert(await p.locator('button.grid').count() === 0, 'Query treated as a pattern');
      await p.fill('#search', '<img>');
      assert(await p.locator('#list img').count() === 0, 'Search interpreted as HTML');
      await p.locator('button.grid').first().click();
      await p.click('[data-do="read:1"]');
      assert(await p.locator('#modal mark').textContent() === '<img>', 'Reader highlight shifted');
      assert(await p.locator('#modal mark').evaluate(el => {
        const rect = el.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= innerHeight;
      }), 'Reader did not scroll to match');
      assert(await p.locator('#modal .reader').evaluate(el =>
        el.getBoundingClientRect().top >= document.querySelector('#modal .close').getBoundingClientRect().bottom
      ), 'Close control overlaps the reading area');
      await p.click('#modal .close');
      await p.click('#detail .close');
      await p.fill('#search', 'no such topic');
      await p.click('[data-do=clear]');
      await p.click('#pageEnd button:last-child');
      assert(await p.locator('button.grid').first().evaluate(el => {
        const top = el.getBoundingClientRect().top;
        return top >= document.querySelector('#toolbar').getBoundingClientRect().bottom - 1 && top < innerHeight;
      }), 'First row hidden after paging');
      await p.selectOption('#pageStart select', '1');
    }
    fixture.topics.length = 81;
    fixture.revision++;
    await p.click('#refresh');
    await p.waitForFunction(() => document.querySelectorAll('button.grid').length === 20 &&
      document.querySelector('#summary').textContent.includes('81'));
    await p.selectOption('#pageStart select', '5');
    assert(await p.locator('button.grid').count() === 1, 'Expected one last topic');
    fixture.topics.pop();
    fixture.revision++;
    await p.click('#refresh');
    await p.waitForFunction(() => document.querySelectorAll('button.grid').length === 20);
    for (const picker of ['#pageStart select', '#pageEnd select'])
      assert(await p.inputValue(picker) === '4', 'Pager missed a removed last page');
    return 'Navigation passed at 2560, 2304, 1920, 1280, 761, 390 and 320 px';
  } finally {
    await p.unroute('**/api/board?*', serve);
    if (size) await p.setViewportSize(size);
    await p.goto(origin.origin);
  }
}
