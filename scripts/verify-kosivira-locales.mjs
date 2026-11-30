import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const choices = { en: "English", fr: "Français", de: "Deutsch", es: "Español", pt: "Português" };
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--strictPort", "--port", "4173"]);
let browser;
const read = (locator) => locator.textContent();
try {
  for (let i = 0; ; i++) {
    if (await fetch(origin).then((response) => response.ok).catch(() => false)) break;
    if (i === 60) throw new Error("Preview did not start");
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  browser = await chromium.launch();
  await mkdir("review-screenshots", { recursive: true });
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    page.setDefaultTimeout(15_000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const english = {};
    for (const [language, name] of Object.entries(choices)) {
      await page.goto(origin);
      const controls = page.locator("header");
      await controls.locator('button[aria-label][aria-expanded]').filter({ hasText: /^(EN|FR|DE|ES|PT)$/i }).click();
      const menu = controls.locator("ul").filter({ has: page.getByRole("button", { name: "Français", exact: true }) });
      await menu.getByRole("button").last().waitFor();
      assert.deepEqual((await menu.getByRole("button").allTextContents()).map((value) => value.trim()), Object.values(choices));
      await menu.getByRole("button", { name, exact: true }).click();
      await page.waitForFunction((lang) => document.documentElement.lang === lang, language);
      const check = async (id, locator) => {
        const copy = (await read(locator)).trim().replace(/\s+/g, " ");
        assert(copy.length > 3, id);
        if (language === "en") english[id] = copy;
        else assert.notEqual(copy, english[id], language + " left English in " + id);
      };
      const fits = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), language + " horizontal overflow at " + width);
      await fits();
      for (const [id, selector] of Object.entries({ hero:"#home h1", about:"#about h2", origins:"#operations h2", founder:"#leadership h4", partnership:"#partner h2", impact:"#impact h2", footer:"footer h2", newsroom:"#news h2" })) await check(id, page.locator(selector).first());
      await page.reload();
      await page.waitForFunction((lang) => document.documentElement.lang === lang, language);
      await page.goto(origin + "/#industries");
      const industries = page.locator("#businesses article");
      await industries.last().waitFor();
      assert.equal(await industries.count(), 23);
      for (let index = 0; index < 23; index++) await check("industry-" + index, industries.nth(index).locator("p").last());
      await industries.first().getByRole("button").click();
      const industryDialog = page.getByRole("dialog");
      await check("industry-dialog", industryDialog.locator("p").nth(1));
      await page.keyboard.press("Escape");
      await industryDialog.waitFor({ state: "hidden" });
      await page.goto(origin + "/#innovation");
      const innovation = page.locator("#businesses article:visible");
      for (let index = 0; index < 6; index++) {
        await check("innovation-" + index, innovation.nth(index).locator("p").last());
      }
      await page.goto(origin + "/#news");
      const news = page.locator("#news article");
      assert.equal(await news.count(), 11);
      for (let index = 0; index < 11; index++) {
        const card = news.nth(index);
        await check("news-title-" + index, card.locator("h3"));
        await check("news-excerpt-" + index, card.locator("p").last());
        await card.getByRole("button").click();
        const dialog = page.getByRole("dialog");
        await check("news-body-" + index, dialog.locator("p").last());
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
      }
      const atWidth = width === 1440 || (width === 390 && language !== "en");
      if (atWidth) await page.locator("#news").screenshot({path:"review-screenshots/newsroom-"+language+"-"+width+".png",animations:"disabled",style:"header{visibility:hidden} #news div:has(>article), #news div:has(>h2){opacity:1!important;transform:none!important}"});
      await page.goto(origin + "/digital-services.html");
      await page.waitForFunction((lang) => document.documentElement.lang === lang, language);
      await fits();
      await check("services-introduction", page.locator("main > section > p").nth(1));
      await check("portfolio", page.locator("#portfolio article p").last());
      await check("services-form", page.locator("#enquiry h2"));
      await page.locator("#enquiry button[type=submit]").click();
      const message = await page.locator('#enquiry input[name="name"]').evaluate((field) => field.validationMessage);
      assert(message.length > 12);
      if (language === "en") english.validation = message;
      else assert.notEqual(message, english.validation);
      if (atWidth) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({path:"review-screenshots/services-"+language+"-"+width+".png",animations:"disabled"});
      }
      if (width === 1440 && language !== "en") {
        for(const path of ["detectaid.html","kosivira-connect.html","kosivira-drivepass.html"]){
          await page.goto(origin + "/" + path);
          await page.waitForFunction((lang) => document.documentElement.lang === lang, language);
        }
      }
      assert.deepEqual(errors, []);
      console.log("Passed " + language + " at " + width + "px");
    }
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
