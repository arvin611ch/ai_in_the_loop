// Run with the same local Playwright page as browser-flow.js.
async (page) => {
  const origin = new URL(page.url());
  if (!['127.0.0.1', 'localhost'].includes(origin.hostname)) throw Error('Local server only');
  page.setDefaultTimeout(5000);
  await page.goto(origin.origin);
  await page.click('#group');
  const create = page.locator('[data-api=create]');
  await create.locator('[name=name]').fill('AI 模擬測試');
  await create.locator('[name=actor]').fill('測試甲');
  await create.locator('button').click();
  await page.waitForURL(/#\d{12}$/);
  await page.click('#add');
  await page.fill('[name=title]', '延遲寫入');
  await page.click('[data-api=topics] button');
  const editor = page.locator('[data-api=notes] textarea');
  const submit = page.locator('[data-api=notes] button.primary');
  await editor.fill('第一筆');
  let release;
  const delayed = new Promise((resolve) => { release = resolve; });
  await page.route('**/api/notes?*', async (route) => {
    const response = await route.fetch();
    await delayed;
    await route.fulfill({ response });
  }, { times: 1 });
  const sent = page.waitForRequest('**/api/notes?*');
  await submit.click();
  await sent;
  await editor.fill('送出後才寫的新草稿');
  release();
  await page.locator('#detail article').waitFor();
  if ((await editor.inputValue()) !== '送出後才寫的新草稿') throw Error('Late response erased new draft');

  // Reject an otherwise valid write, then interrupt the first recovery read.
  await page.route('**/api/notes?*', (route) => route.fulfill({
    status: 400, json: { error: 'This topic changed. Refresh, review the latest notes, and try again' },
  }), { times: 1 });
  await submit.click();
  const latest = page.locator('[data-do=latest]');
  await latest.waitFor();
  await page.route(/\/api\/board\?room=\d+$/, (route) => route.abort(), { times: 1 });
  await latest.click();
  await page.locator('#detail .alert').filter({ hasText: '重試' }).waitFor();
  if (!await submit.isDisabled()) throw Error('Stale submit enabled');
  await latest.click();
  await latest.waitFor({ state: 'hidden' });
  if (await submit.isDisabled() || (await editor.inputValue()) !== '送出後才寫的新草稿')
    throw Error('Retry did not restore editor');
  await submit.click();
  await page.locator('#detail article').nth(1).waitFor();
  await page.click('#detail .close');
  let finishRefresh;
  const refreshing = new Promise((resolve) => { finishRefresh = resolve; });
  await page.route(/\/api\/board\?room=\d+$/, async (route) => {
    await refreshing;
    await route.continue();
  }, { times: 1 });
  await page.click('#refresh');
  await page.click('button.grid');
  if (await page.isVisible('#detail')) throw Error('Opened stale topic during refresh');
  finishRefresh();
  await page.locator('#detail').waitFor();
  await editor.fill('只修改信心程度');
  let unlock;
  const releaseSave = new Promise(resolve => { unlock = resolve; });
  await page.route('**/api/notes?*', async route => {
    const response = await route.fetch();
    await releaseSave;
    await route.fulfill({ response });
  }, { times: 1 });
  const sending = page.waitForRequest('**/api/notes?*');
  await submit.click();
  await sending;
  const confidence = page.locator('[data-api=notes] select');
  await confidence.selectOption('low');
  unlock();
  await page.locator('#detail article').nth(2).waitFor();
  if (await confidence.inputValue() !== 'low') throw Error('Confidence selection lost');

  // Let the server commit the note, but withhold its response beyond the client timeout.
  let posts = 0, releaseResponse;
  const held = new Promise(resolve => { releaseResponse = resolve; });
  await page.route('**/api/notes?*', async route => {
    posts++;
    const response = await route.fetch();
    await held;
    await route.fulfill({ response }).catch(() => {});
  });
  await editor.fill('已送達但未收到回應');
  await submit.click();
  try {
    await page.locator('#detail .alert').filter({ hasText: '逾時' }).waitFor({ timeout: 18000 });
    if (!await submit.isDisabled()) throw Error('Retry enabled before sync');
    await latest.click();
    await latest.waitFor({ state: 'hidden' });
    await page.locator('#detail article').nth(3).waitFor();
    if (posts !== 1 || await submit.isDisabled() || await editor.inputValue() !== '已送達但未收到回應')
      throw Error('Lost draft or repeated an uncertain save');
  } finally {
    releaseResponse();
  }
  return 'Delayed draft, offline retry, refresh and write timeout passed';
}
