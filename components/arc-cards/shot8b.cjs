const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));
  for (const [y, name] of [[4300,'snap'],[4600,'full']]) {
    await p.evaluate(y => window.scrollTo(0,y), y);
    await new Promise(r => setTimeout(r, 1200));
    await p.screenshot({ path: `/downloads/verify-video8-${name}.png` });
  }
  await b.close();
})();
