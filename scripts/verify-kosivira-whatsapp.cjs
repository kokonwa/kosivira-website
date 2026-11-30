const assert = require("node:assert/strict");
const { chromium } = require(process.argv[2]);
const origin = process.argv[3];
const url = "https://wa.me/2347048156422?text=Hello%20KOSIVIRA%2C%20I%20would%20like%20to%20enquire%20about%20your%20services";
const languages = { en: "English", fr: "Français", de: "Deutsch", es: "Español", pt: "Português" };
const pages = ["/", "/digital-services.html", "/detectaid.html", "/kosivira-connect.html", "/kosivira-drivepass.html"];
const labels = { en: "Chat with us", fr: "Discutez avec nous", de: "Chatten Sie mit uns", es: "Chatea con nosotros", pt: "Converse connosco" };

(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [390, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      for (const [lang, label] of Object.entries(labels)) {
        for (const path of pages) {
          await page.goto(origin + path, { waitUntil: "domcontentloaded" });
          if (path === "/") {
            const controls = page.locator("header");
            await controls.locator('button[aria-label][aria-expanded]').filter({ hasText: /^(EN|FR|DE|ES|PT)$/i }).click();
            await controls.getByRole("button", { name: languages[lang], exact: true }).click();
          }
          const chat = page.locator(".kosivira-whatsapp-chat");
          await page.waitForFunction((name) => document.querySelector(".kosivira-whatsapp-chat")?.getAttribute("aria-label") === name, label + " · WhatsApp");
          assert.equal(await chat.getAttribute("href"), url);
          assert.equal(await chat.getAttribute("target"), "_blank");
          await chat.locator("img").evaluate((image) => image.decode());
          const { x, width: buttonWidth, y, height } = await chat.evaluate((element) => element.getBoundingClientRect().toJSON());
          assert.equal(buttonWidth, 56);
          assert.equal(height, 56);
          assert.equal(Math.round(width - (x + buttonWidth)), 16);
          assert.equal(Math.round(850 - (y + height)), 16);
          if (path === "/" || path === "/digital-services.html") {
            const inline = page.locator('a[href="' + url + '"]:not(.kosivira-whatsapp-chat)');
            assert(await inline.count() >= 2);
            assert.equal(await page.locator('footer a[href="' + url + '"]').count(), 1);
            const section = path === "/" ? "#partner" : "main";
            assert.equal(await page.locator(section + ' a[href="' + url + '"]').count(), 1);
          }
          if (path === "/digital-services.html") {
            const field = page.locator("#enquiry input[name=name]");
            await field.focus();
            assert.equal(await chat.isVisible(), false);
            await page.evaluate(() => { document.activeElement.blur(); scrollTo({ top: 0, behavior: "instant" }); });
            await chat.waitFor({ state: "visible" });
            await chat.hover();
            assert(await chat.locator("span").isVisible());
            if (lang === "en") {
              await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, body: "QA destination" }));
              const [popup] = await Promise.all([page.waitForEvent("popup"), chat.click()]);
              await popup.waitForURL(url);
              await popup.close();
              await context.unroute("https://wa.me/**");
            }
            await page.evaluate(() => {
              document.activeElement.blur();
              const button = document.createElement("button");
              button.id = "qa-under-chat";
              button.style.cssText = "position:fixed;bottom:16px;right:16px;width:56px;height:56px;z-index:10";
              document.body.append(button);
              window.dispatchEvent(new Event("resize"));
            });
            await chat.waitFor({ state: "hidden" });
            await page.locator("#qa-under-chat").click();
          }
        }
        console.log(width + "px " + lang + " — all five pages passed");
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });


