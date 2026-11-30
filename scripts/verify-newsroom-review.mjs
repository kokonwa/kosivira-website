import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
const origin = "http://127.0.0.1:4173";
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"]);
const expected = new Map([
 ["Kosivira Outlines Its Future Child Welfare Initiative", "child-welfare"],
 ["Introducing Kosivira Digital Services", "digital-services"],
 ["DetectAid and Accessible Engineering", "detectaid"],
 ["Kosivira Connect and Secure", "connect-secure"],
 ["DrivePass and Blind Date Concept Updates", "drivepass-blind-date"],
 ["Engineering and Future Industrial Opportunities", "industrial-opportunities"],
 ["Sustainability and Responsible Enterprise", "sustainability"],
]);
let browser;
try {
 for (let i=0;;i++) {
   if (await fetch(origin).then(r=>r.ok).catch(()=>false)) break;
   if (i===60) throw Error("Preview server unavailable");
   await new Promise(resolve=>setTimeout(resolve,250));
 }
 await mkdir("review-screenshots", {recursive:true});
 browser=await chromium.launch();
 for (const width of [390,768,1440]) {
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
  await page.goto(origin+"/#news");
  const news=page.locator("#news");
  const cards=news.locator("article");
  await cards.last().waitFor();
  assert.equal(await cards.count(),11);
  assert(await news.evaluate(e=>e.scrollWidth<=window.innerWidth));
  const titles=await cards.locator("h3").allTextContents();
  for (const title of titles) {
   const card=cards.filter({has:page.getByRole("heading",{name:title,exact:true})});
   const image=card.locator("img");
   const data=await image.evaluate(async img=>{img.loading="eager";await img.decode();return [img.getAttribute("src"), img.alt, img.naturalWidth,img.naturalHeight,getComputedStyle(img).objectFit]});
   if (expected.has(title)) {
    assert.deepEqual([data[0],...data.slice(2)],["/newsroom-"+expected.get(title)+".webp",674,220,"contain"]);
    assert(data[1].length>10);
    await card.getByText("Illustrative artwork",{exact:false}).waitFor();
   } else {assert(!data[0].includes("newsroom-"));assert(data[2]>0);}
   await card.getByRole("button",{name:"Read article · "+title,exact:true}).click();
   const dialog=page.getByRole("dialog",{name:title,exact:true});
   await dialog.waitFor();
   assert((await dialog.locator("p").textContent()).length>20);
   if (expected.has(title)) assert.equal(await dialog.locator("img").getAttribute("alt"),data[1]);
   if(title==="DetectAid and Accessible Engineering") await page.screenshot({path:"review-screenshots/newsroom-dialog-"+width+".png",animations:"disabled"});
   await page.keyboard.press("Escape");
   await dialog.waitFor({state:"hidden"});
  }
  for(const filter of await news.locator('button[aria-pressed]').all()) {
   const label=(await filter.textContent()).trim();
   if(label==="All") continue;
   await filter.click();
   const current=await cards.count();
   assert(current>0&&current<11,label);
   for(const card of await cards.all()) assert((await card.textContent()).includes(label));
  }
  await news.getByRole("button",{name:"All",exact:true}).click();
  assert.equal(await cards.count(),11);
  await cards.locator("img").evaluateAll(async imgs=>Promise.all(imgs.map(async img=>{img.loading="eager";await img.decode();})));
  await news.screenshot({path:"review-screenshots/newsroom-"+width+".png",animations:"disabled",style:"header { visibility: hidden }"});
  await page.close();
  console.log("Passed all 11 article images, dialogs and filters at "+width+"px.");
 }
} finally {await browser?.close();server.kill();}
