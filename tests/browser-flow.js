async (a) => {
  const b = await a.context().newPage(),
    out = [],
    errors = [];
  for (const p of [a, b]) {
    p.setDefaultTimeout(8000);
    p.on('pageerror', (e) => errors.push(e.message));
  }
  if (!['127.0.0.1', 'localhost'].includes(await a.evaluate(() => location.hostname)))
    throw Error('Run on a local demo server');
  await a.goto(await a.evaluate(() => location.origin));
  const click = (p, s) => p.click(s),
    fill = (p, s, v) => p.fill('[name=' + s + ']:visible', v);
  async function send(p, act, status = 200) {
    const [r] = await Promise.all([
      p.waitForResponse((r) => r.request().method() === 'POST'),
      click(p, act === 'publish' ? '#publish' : '[data-api=' + act + '] button'),
    ]);
    if (r.status() !== status) throw Error(await r.text());
    out.push(act + status);
    await p.waitForTimeout(130);
  }
  await click(a, '#group');
  await fill(a, 'name', '期末複習小組');
  await fill(a, 'actor', '小安');
  await send(a, 'create');
  await b.setViewportSize({ width: 390, height: 844 });
  await b.goto(a.url());
  await b.waitForSelector('#identity button');
  if (!(await b.innerText('#identity button')).includes('加入小組')) throw Error('Name leaked across tabs');
  await click(b, '#identity button');
  await fill(b, 'actor', '小宇');
  await send(b, 'join');
  await click(a, '#add');
  await fill(a, 'title', '交易的原子性');
  await send(a, 'topics');
  await fill(a, 'explanation', '所有操作一起完成或一起失敗。');
  await send(a, 'notes');
  await click(b, '#refresh');
  await b.locator('button.grid').filter({ hasText: '1 則筆記' }).waitFor();
  await click(b, 'button.grid');
  await fill(b, 'explanation', '如果失敗應回滾。');
  await b.check('[name=disputed]');
  await fill(a, 'explanation', '保留草稿');
  await send(b, 'notes');
  await a.waitForSelector('[data-do=latest]');
  if (!await a.isDisabled('[data-api=notes] button.primary')) throw Error('Stale note can be submitted');
  await click(a, '[data-do=latest]');
  if ((await a.inputValue('[data-api=notes] textarea')) !== '保留草稿') throw Error('draft lost');
  await a.reload();
  await click(a, 'button.grid');
  if ((await a.inputValue('[data-api=notes] textarea')) !== '保留草稿') throw Error('reload lost');
  await fill(a, 'explanation', '請確認回滾條件。');
  await send(a, 'notes');
  await a.selectOption('[name=owner]', '小安');
  await send(a, 'owner');
  await click(a, '[data-do=compare]');
  if (await a.locator('#comparison .passage').count() !== 2) throw Error('Missing comparison');
  if (!await a.locator('#comparison .dissent').isVisible()) throw Error('Missing disagreement');
  await a.locator('#comparison select').first().selectOption('2');
  if (!(await a.locator('#comparison .passage').first().innerText()).includes('請確認回滾條件'))
    throw Error('Wrong comparison note');
  await fill(a, 'resolution', '交易內的操作全部成功或全部失敗。');
  await fill(a, 'source', 'ACID 講義');
  await click(a, '[data-do=compare]');
  await click(a, '[data-do=compare]');
  if ((await a.inputValue('[name=source]')) !== 'ACID 講義') throw Error('Lost source draft');
  await send(a, 'resolve');
  await click(a, '#detail .close');
  await send(a, 'publish');
  await click(a, '[data-do="view:board"]');
  await click(a, 'button.grid');
  await a.selectOption('[name=owner]', '小宇');
  await send(a, 'owner');
  await click(a, '#detail .close');
  if (!(await a.isDisabled('#publish'))) throw Error('publish allowed');
  await click(a, '[data-do="view:events"]');
  await click(b, '[data-do=latest]');
  await click(b, '#detail .close');
  await click(b, '[data-do="view:mine"]');
  await b.fill('#search', '回滾');
  out.push(
    await b.locator('button.grid').count(),
    await b.evaluate(() => document.documentElement.scrollWidth),
    a.url(),
  );
  if (out.at(-3) !== 1 || out.at(-2) > 390) throw Error('Task search or mobile width failed');
  if (errors.length) throw Error(errors.join(' '));
  await b.close();
  return out;
}
