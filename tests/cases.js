import { chromium } from "playwright-core";
import { once } from "node:events";
import assert from "node:assert/strict";
import { server } from "../server.js";
import { portfolio } from "../portfolio.config.js";

server.listen(0,"127.0.0.1");
await once(server,"listening");
const root="http://127.0.0.1:"+server.address().port+"/";
const browser=await chromium.launch({channel:process.env.BROWSER||"msedge"});
try {
  const page=await browser.newPage({reducedMotion:"reduce"});
  const errors=[];
  page.setDefaultTimeout(4500);
  page.on("pageerror",e=>errors.push(e.message));
  page.on("response",r=>{ if (r.status()>=400) errors.push(r.url()); });
  for(const [width,height] of [[1440,900],[1366,768],[1920,1080]]) {
    await page.setViewportSize({width,height});
    for(const p of portfolio.projects.filter(p=>p.page)) {
      await page.goto(root+p.page);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator(".stack li").count(),p.technologies.length);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.screenshot({path:"test-results/case-"+p.id+"-"+width+".jpg",fullPage:width===1440});
      if(p.id==="mips") {
        await page.getByRole("button",{name:"Radiación UV"}).click();
        assert.match(await page.locator(".glass").textContent(),/UV/);
        await page.locator("summary").last().click();
      }
      if(p.id==="lev-ics") {
        await page.locator(".targets button").last().click();
        assert.match(await page.locator(".module").textContent(),/Kaspersky/);
        await page.locator(".zones button").first().click();
        assert.match(await page.locator(".module").textContent(),/Bash/);
      }
      if(p.id==="sage") {
        await page.getByText("Después",{exact:true}).click();
        assert.match(await page.locator(".story").textContent(),/analista/);
        await page.locator(".questions button").first().focus();
        await page.keyboard.press("Enter");
        assert.match(await page.locator(".reply").textContent(),/QR/);
      }
      await page.locator(".foot .back").click();
      await page.waitForSelector('[data-scene="'+p.id+'"]');
      await page.locator("#"+p.id+" .hint .case-link").click();
      await page.waitForURL(root+p.page);
      await page.locator(".mast .back").click();
      await page.waitForSelector('[data-scene="'+p.id+'"]');
      await page.locator("#"+p.id+" [aria-expanded]").first().click();
      await page.locator(".card .case-link").click();
      await page.waitForURL(root+p.page);
    }
    console.log(width,"cases OK");
  }
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto(root+"index.html#mips");
  await page.waitForSelector('[data-scene="mips"]');
  await page.evaluate(()=>scrollBy({top:360,behavior:"instant"}));
  await page.waitForTimeout(700);
  const pos=await page.evaluate(()=>scrollY);
  await page.locator("#mips .hint .case-link").click();
  await page.locator(".mast .back").click();
  await page.waitForSelector('[data-scene="mips"]');
  assert(Math.abs(await page.evaluate(()=>scrollY)-pos)<2);
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  server.close();
}
