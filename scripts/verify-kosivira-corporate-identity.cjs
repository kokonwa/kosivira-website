const assert = require("node:assert/strict");
const { mkdir } = require("node:fs/promises");
const { chromium } = require("playwright");
const root = "http://127.0.0.1:4173";
const labels = { en: ["English", "About our company"], fr: ["Français", "À propos de notre entreprise"], de: ["Deutsch", "Über unser Unternehmen"], es: ["Español", "Sobre nuestra empresa"], pt: ["Português", "Sobre a nossa empresa"] };

(async () => {
  const browser = await chromium.launch();
  try {
    await mkdir("brand-review", { recursive: true });
    for (const width of [320, 390, 768, 1280, 1440, 1920]) {
      const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: "reduce" });
      page.setDefaultTimeout(10000);
      const matrix = Object.entries(labels);
      for (const [lang, [menuName, aboutLabel]] of matrix) {
        await page.goto(root, { waitUntil: "domcontentloaded" });
        const header = page.locator("header").first();
        await header.locator('button[aria-label][aria-expanded]').filter({ hasText: /^(EN|FR|DE|ES|PT)$/i }).click();
        await header.getByRole("button", { name: menuName, exact: true }).click();
        await page.waitForFunction((lang) => document.documentElement.lang === lang, lang);
        const verifyBrand = async () => {
          const brand = page.locator(".kosivira-brand").first();
          assert.equal(await brand.locator(".kosivira-brand-name").textContent(), "KOSIVIRA");
          assert.equal(await brand.locator(".kosivira-brand-company").textContent(), "GOLDEN HORIZON LIMITED");
          assert((await brand.locator(".kosivira-brand-tagline").textContent()).replace(/\s/g, " ").includes(" · "));
          if (lang !== "en") assert(!(await brand.locator(".kosivira-brand-tagline").textContent()).startsWith("Engineering"));
          assert((await brand.locator("img").getAttribute("src")).endsWith("kosivira-silver-emblem.webp"));
          await brand.locator("img").evaluate((image) => image.decode());
          await page.evaluate(() => document.fonts.ready);
          const fits = await brand.evaluate((el) => {
            const name = el.querySelector(".kosivira-brand-company");
            const range = document.createRange();
            range.selectNodeContents(name);
            const text = range.getBoundingClientRect();
            const box = el.getBoundingClientRect();
            return { right: text.right, box: box.right, rects: range.getClientRects().length, whiteSpace: getComputedStyle(name).whiteSpace, font: getComputedStyle(name).fontSize };
          });
          if (!(fits.right <= fits.box + 1 && fits.right <= width && fits.rects === 1)) {
            await page.screenshot({ path: "brand-review/diagnostic-" + width + "-" + lang + ".png" });
            assert.fail(page.url() + " " + width + "px " + lang + " " + JSON.stringify(fits));
          }
          assert.equal(await page.locator(".kosivira-whatsapp-chat").count(), 1);
        };
        const verifyHeader = async () => {
          await verifyBrand();
          assert(await page.locator("header").first().evaluate((el) => {
            const row = el.firstElementChild;
            const boxes = [...row.children].filter((child) => getComputedStyle(child).display !== "none").map((child) => child.getBoundingClientRect());
            return boxes.every((box, i) => box.right <= innerWidth && (i === 0 || box.left >= boxes[i - 1].right));
          }), "header controls overlap");
        };
        await verifyHeader();
        const about = page.locator("#about");
        const title = about.getByRole("heading", { name: /^Kosivira Golden Horizon Limited$/i });
        assert.equal(await about.getByText(aboutLabel, { exact: true }).count(), 1);
        assert(await title.evaluate((el) => {
          const primary = getComputedStyle(el);
          const secondary = getComputedStyle(el.nextElementSibling);
          return primary.textTransform === "uppercase" && parseFloat(primary.fontSize) > parseFloat(secondary.fontSize) &&
            el.nextElementSibling.querySelector(".text-gradient-gold") && el.scrollWidth <= el.clientWidth;
        }));
        if (width < 1440) {
          const menu = header.locator('button[aria-expanded]').filter({ hasNotText: /^(EN|FR|DE|ES|PT)$/i });
          await menu.click();
          await header.locator('nav:visible a[href="#about"]').waitFor();
          await menu.click();
          await header.locator('nav:visible a[href="#about"]').waitFor({state: "hidden"});
        } else {
          await header.locator('nav:visible a[href="#about"]').waitFor();
        }
        if ([390, 768, 1440].includes(width) && ["en", "de"].includes(lang)) {
          await header.screenshot({ path: "brand-review/header-" + lang + "-" + width + ".png", animations: "disabled" });
          await title.scrollIntoViewIfNeeded();
          await title.evaluate((el) => el.parentElement.style.cssText += ";opacity:1;transform:none");
          await page.screenshot({ path: "brand-review/about-" + lang + "-" + width + ".png", animations: "disabled" });
        }
        await page.goto(root + "/digital-services.html", { waitUntil: "domcontentloaded" });
        await page.waitForFunction((lang) => document.documentElement.lang === lang, lang);
        await verifyHeader();
        assert.equal(await page.locator("#enquiry form").count(), 1);
        if ([320, 768, 1440].includes(width)) {
          for (const demo of ["detectaid", "kosivira-connect", "kosivira-drivepass"]) {
            await page.goto(root + "/" + demo + ".html", { waitUntil: "domcontentloaded" });
            await page.waitForFunction((lang) => document.documentElement.lang === lang, lang);
            await verifyBrand();
          }
        }
        console.log(width + "px " + lang + " passed");
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
