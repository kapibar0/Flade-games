const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 393, height: 852 } });
  await ctx.addInitScript(() => {
    localStorage.setItem('flade-start-done','1'); localStorage.setItem('flade-onboarded','1');
    localStorage.setItem('flade-lang','ru'); localStorage.setItem('flade-theme-v200','dark');
    localStorage.setItem('flade-profile-v350', JSON.stringify({ glass: true, glassCfg: { alpha: 8, blur: 8, hi: 28 } }));
  });
  const pg = await ctx.newPage();
  await pg.goto('http://localhost:9402/index.html', { waitUntil: 'load' });
  await pg.waitForTimeout(1200);
  console.log(await pg.evaluate(() => { const r = document.querySelector('.acc-row'); return r ? getComputedStyle(r).backgroundColor + ' | ' + getComputedStyle(r).borderTopWidth : 'none'; }));
  await b.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
