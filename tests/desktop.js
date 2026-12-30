import {chromium} from "playwright-core";
import {server} from "../server.js";
import assert from "node:assert/strict";
import {once} from "node:events";

server.listen(0,"127.0.0.1");
await once(server,"listening");
const browser = await chromium.launch({channel:process.env.BROWSER || "msedge"});
try {
  const page = await browser.newPage({reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror", e=>errors.push(String(e)));
  page.on("response", r=>{ if (r.status()>=400) errors.push(r.url()); });
  page.setDefaultTimeout(6500);
  async function checkKnowledgeAccess() {
    const node = page.locator('#lev-ics [aria-label="Conocimientos"]');
    const bounds = await node.locator("circle").last().boundingBox();
    const panel = await page.locator("#lev-ics .slot-1").boundingBox();
    assert(panel.y + panel.height < bounds.y, "Contexto invade el nodo Conocimientos");
    await node.click({timeout:2000});
    await page.waitForSelector("#lev-ics .slot-3");
    assert.equal(await page.locator(".card").count(),1);
  }
  await page.goto("http://127.0.0.1:" + server.address().port);
  for (const [width,height] of [[1440,900],[1920,1080],[1366,768]]) {
    await page.setViewportSize({width,height});
    await page.locator(".signature").click();
    await page.waitForSelector('[data-scene="inicio"]');
    await page.locator(".mail").click();
    await page.waitForSelector("#contact:popover-open");
    await page.keyboard.press("Escape");
    await page.locator(".explore-link").click();
    for (const id of ["mips","lev-ics","sage","cierre"]) {
      if (id !== "mips") await page.locator('.journey-node[href="#'+id+'"]').click();
      await page.waitForSelector('[data-scene="'+id+'"]');
      await page.waitForTimeout(120);
      if (width===1440) await page.screenshot({path:"test-results/"+id+".jpg"});
      if (id==="cierre") break;
      const triggers = page.locator("#"+id+" [aria-expanded]");
      assert.equal(await triggers.count(),4);
      for (let i=0;i<4;i++) {
        await triggers.nth(i).click();
        await page.waitForSelector(".card");
        assert.equal(await page.locator(".card").count(),1);
        if (id==="sage" && i===2) {
          await page.evaluate(()=>document.fonts.ready);
          const fonts=await page.locator(".card :is(.brand,h3,p,.tech li)").evaluateAll(
            items=>items.map(el=>getComputedStyle(el).fontFamily)
          );
          assert(fonts.length>3 && fonts.every(font=>font.startsWith("Lato")), "Lato en toda la ficha de Tecnologías de SAGE");
        }
        if (id==="lev-ics" && i===1) {
          assert.deepEqual(await page.locator(".role-map dt").allTextContents(),["Ataque","Víctima","Defensa"]);
          assert.deepEqual(await page.locator(".role-map li").allTextContents(),["Bash","PowerShell","AVEVA","Kaspersky ICS"]);
        }
        if (id==="lev-ics") {
          await page.getByLabel("Minimizar",{exact:true}).click();
          await page.getByLabel("Restaurar",{exact:true}).click();
        }
        if (id==="sage") {
          const open=page.locator(".hall [aria-expanded=true] + .door-interior");
          await page.waitForFunction(()=>document.querySelector(".hall [aria-expanded=true] + .door-interior")?.style.opacity==="1");
          assert.equal(await open.locator("image").count(),1);
          assert((await open.locator(".edge").boundingBox()).width>1);
        }
        if (width===1440) {
          await page.waitForTimeout(230);
          await page.screenshot({path:"test-results/"+id+"-"+["summary","context","tech","knowledge"][i]+".jpg"});
        }
        if (id==="lev-ics" && i===1) await checkKnowledgeAccess();
        await page.keyboard.press("Escape");
        assert.equal(await page.locator(".card").count(),0);
      }
    }
    console.log(width,"OK");
  }
  assert.equal(await page.evaluate(()=>document.getAnimations().some(a=>["breeze","type-line","earth-turn","monitor"].includes(a.animationName))),false);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.locator(".scroll-cue").click();
  await page.waitForFunction(()=>scrollY===0);
  await page.waitForTimeout(1100);
  await page.screenshot({path:"test-results/inicio.jpg"});
  await page.evaluate(()=>{
    const turn=document.getAnimations().find(a=>a.animationName==="earth-turn");
    turn.currentTime=42000;
  });
  await page.screenshot({path:"test-results/earth-turn.jpg"});
  await page.mouse.move(180,300);
  await page.mouse.wheel(0,480);
  await page.waitForFunction(()=>document.body.dataset.scene==="mips");
  await page.waitForFunction(()=>Math.abs(scrollY-document.querySelector("#mips").offsetTop)<2);
  await page.locator(".display button").first().focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector(".card");
  await page.locator(".display button").last().click();
  assert.equal(await page.locator(".card").count(),1);
  assert.equal(await page.locator(".card h3").textContent(),"Conocimientos");
  await page.getByLabel("Cerrar",{exact:true}).click();
  await page.mouse.move(1150,360);
  await page.waitForTimeout(580);
  assert.notEqual(await page.locator(".cradle").evaluate(e=>getComputedStyle(e).transform),"none");
  await page.screenshot({path:"test-results/tilt.jpg"});
  const jump = async (id,fraction,name) => {
    await page.evaluate(([id,f])=>{
      // A slow screenshot can leave the previous connector settling.
      dispatchEvent(new WheelEvent("wheel"));
      const scene=document.getElementById(id);
      scrollTo({top:scene.offsetTop+f*scene.offsetHeight,behavior:"instant"});
      dispatchEvent(new Event("resize"));
    },[id,fraction]);
    await page.waitForTimeout(70);
    await page.screenshot({path:"test-results/"+name+".jpg"});
  };
  for (const id of ["inicio","mips","lev-ics","sage"]) {
    if (id!=="inicio") {
      await jump(id,.425,id+"-inside");
      await page.waitForSelector('[data-scene="'+id+'"]');
      const targets=page.locator("#"+id+" [aria-expanded]");
      for (const target of await targets.all()) {
        await target.waitFor({state:"visible"});
        const box=await target.boundingBox();
        assert(box.x+box.width/2>0 && box.x+box.width/2<1366,id+" cropped");
        await target.click();
        assert.equal(await target.getAttribute("aria-expanded"),"true",id+" "+await target.getAttribute("aria-label"));
        if(id==="lev-ics" && await target.getAttribute("aria-label")==="Contexto") {
          await page.waitForTimeout(230);
          await checkKnowledgeAccess();
        }
        if(id==="sage") {
          const box = await page.locator(".hall .logo").boundingBox();
          assert(Math.abs(box.x+box.width/2-683)<2,"center after focus");
          if (await target.getAttribute("id")==="door-04") {
            await page.waitForTimeout(680);
            await page.screenshot({path:"test-results/sage-open.jpg"});
          }
        }
        await page.getByLabel("Cerrar",{exact:true}).click();
      }
    }
    await jump(id,id==="inicio"?.48:.71,id+"-flight");
  }
  await jump("sage",0,"sage-center");
  const logo=await page.locator(".hall .logo").boundingBox();
  assert(Math.abs(logo.x+logo.width/2-683)<2);
  // Return through a connector via native wheel, then use the timeline again.
  await page.mouse.move(170,310);
  await page.mouse.wheel(0,-190);
  await page.waitForFunction(()=>document.body.dataset.scene==="lev-ics");
  await page.waitForFunction(()=>document.querySelector(".passage").hidden);
  await page.locator('.journey-node[href="#sage"]').click();
  await page.waitForFunction(()=>Math.abs(scrollY-document.querySelector("#sage").offsetTop)<1);
  assert.deepEqual([...new Set(errors)],[]);
  console.log("Scroll, teclado, cambio de ficha y recursos OK");
} finally {
  await browser.close();
  server.close();
}
