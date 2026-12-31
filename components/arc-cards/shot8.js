import puppeteer from "/workspace/codegrid/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--force-device-scale-factor=1"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await new Promise(r => setTimeout(r, 800));
const shots = [[1400,"a-orbit1"],[2500,"b-orbit2"],[4050,"c-snap"],[4500,"d-full"]];
for (const [y,name] of shots) {
  await p.evaluate(y => window.scrollTo(0,y), y);
  await new Promise(r => setTimeout(r, 1400));
  await p.screenshot({ path: `/downloads/verify-video8-${name}.png` });
}
const dom = await p.evaluate(() => Array.from(document.querySelectorAll(".card")).map((c,i)=>{
  const r=c.getBoundingClientRect(); const s=getComputedStyle(c);
  return {i, x:Math.round(r.x), y:Math.round(r.y), w:Math.round(r.width), h:Math.round(r.height), t:s.transform.slice(0,40)};
}));
console.log(JSON.stringify(dom,null,1));
await b.close();
