import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], { stdio: "inherit" });
let browser;
try {
  for (let attempt = 0; ; attempt += 1) {
    try {
      if ((await fetch(origin)).ok) break;
    } catch { /* The preview is starting. */ }
    if (attempt === 49) throw new Error("Preview server did not start.");
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  browser = await chromium.launch();
  await mkdir("review-screenshots", { recursive: true });
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    page.setDefaultTimeout(12_000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Building the Golden Horizon of Industry" }).waitFor();
    await page.getByRole("link", { name: "Explore Our Services" }).first().waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Homepage must fit the viewport");
    const heroImage = page.getByRole("img", { name: "Illustration of a future industrial landscape" });
    assert(await heroImage.evaluate(async (image) => { await image.decode(); return image.naturalWidth > 0; }), "The preserved hero image must load");
    await page.screenshot({ path: "review-screenshots/home-" + width + ".png", animations: "disabled" });
    const navbar = page.locator("header");
    const logos = page.locator("header img[src$=\"kosivira-silver-emblem.webp\"], footer img[src$=\"kosivira-silver-emblem.webp\"]");
    assert.equal(await logos.count(), 2);
    for (const logo of await logos.all()) assert(await logo.evaluate(async (image) => { await image.decode(); return image.naturalWidth > 0; }));
    assert.equal(await page.locator('link[rel="icon"]').getAttribute("href"), "/favicon.png");
    assert.equal((await page.request.get(origin + "/favicon.png")).status(), 200);
    for (const source of ["/favicon.png", "/kosivira-silver-emblem.webp"]) {
      assert(await page.evaluate(async (url) => {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        return pixels[3] === 0 && pixels.some((value, i) => i % 4 === 3 && value === 255);
      }, source), source + " must contain transparent and opaque pixels");
    }
    assert.doesNotMatch(await page.locator('meta[name="keywords"]').getAttribute("content"), /generated project|react|vite|nextjs/i);
    assert.match(await page.locator('meta[property="og:image"]').getAttribute("content"), /kosivira-social-card\.webp$/);
    if (width < 1280) {
      await navbar.getByRole("button", { name: "Menu" }).click();
      await page.waitForFunction(() => [...document.querySelectorAll("header nav")].some(nav => nav.offsetHeight > 250 && Number(getComputedStyle(nav).opacity) > 0.99));
      await page.screenshot({ path: "review-screenshots/mobile-navigation-" + width + ".png", animations: "disabled" });
    }
    await navbar.locator("summary:visible").filter({ hasText: "Our Businesses" }).click();
    await navbar.getByRole("link", { name: "Industries" }).click();
    await page.getByText("23 of 23 sectors").waitFor();
    for (const venture of ["Kosivira AutoParts", "Kosivira Automotive", "Kosivira Fashion", "Kosivira Retail", "Kosivira School", "Kosivira Epoxy", "Kosivira Water"]) await page.locator("#businesses").getByText(venture, { exact: true }).waitFor();
    await page.getByRole("button", { name: "Pre-launch Planning", exact: true }).click();
    await page.getByText("1 of 23 sectors").waitFor();
    const details = page.getByRole("button", { name: /View Details.*Kosivira Water/i });
    await details.focus();
    await details.press("Enter");
    await page.getByRole("dialog", { name: "Kosivira Water" }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    assert(await details.evaluate((element) => element === document.activeElement), "Focus must return to the sector button");

    await page.goto(origin + "/#innovation");
    const demos = page.locator("#businesses").getByRole("link", { name: /^Open .* demo$/ });
    await demos.first().waitFor();
    const projectImages = page.locator("#businesses img[alt]");
    const images = await projectImages.evaluateAll(async (elements) => Promise.all(elements.filter((image) => image.getAttribute("alt")).map(async (image) => { image.loading = "eager"; await image.decode(); return image.getAttribute("src"); })));
    assert.deepEqual(images, ["detectaid", "connect", "secure", "drivepass", "blind-date", "test-a"].map((name) => "/kosivira-" + name + ".webp"));
    assert.equal(await page.locator("#businesses").getByRole("img", { name: /Autonomous vehicle research car/ }).count(), 1);
    await page.locator("#businesses").scrollIntoViewIfNeeded();
    await page.locator("#businesses").screenshot({ path: "review-screenshots/innovation-" + width + ".png", animations: "disabled" });
    assert.equal(await demos.count(), 5);
    for (const link of await demos.all()) {
      const href = await link.getAttribute("href");
      if (href.startsWith("https://")) {
        assert.equal(href, "https://blind-date.f-ezeonyebuchi5864.workers.dev/");
        continue;
      }
      const response = await page.request.get(new URL(href, origin).href);
      assert(response.ok(), href);
      assert.match(await response.text(), /<title>[^<]*(DetectAid|Connect|DrivePass)/i);
    }

    await page.goto(origin + "/detectaid.html");
    await page.getByRole("heading", { name: "Prototype test bench" }).waitFor();
    await page.locator("#distance").press("End");
    assert.notEqual(await page.locator("#meters").textContent(), "3.00 m");
    await page.goto(origin + "/kosivira-connect.html");
    await page.getByLabel("Fictional serial number").fill("KC-DEMO-1001");
    await page.getByRole("button", { name: "Register device", exact: true }).click();
    await page.getByRole("tab", { name: "Kosivira Secure" }).click();
    await page.getByRole("button", { name: "Lock selected device" }).click();
    await page.getByRole("button", { name: "Confirm demo lock" }).click();
    assert.match(await page.locator("#security-outcome").textContent(), /shown as locked in this demo/);
    await page.goto(origin + "/kosivira-drivepass.html");
    await page.getByRole("button", { name: "Create a demo profile" }).click();
    await page.getByLabel(/Display name/).fill("Sample Person");
    await page.getByLabel("Demo email").fill("sample@example.test");
    await page.getByLabel("Demo phone").fill("0800 000 0000");
    await page.getByRole("button", { name: "Continue to vehicle" }).click();
    await page.getByLabel("Vehicle name or model").fill("Sample Car");
    await page.getByLabel("Demo plate number").fill("DP-DEMO-001");
    await page.getByLabel("Vehicle colour").fill("Gold");
    await page.getByRole("button", { name: "Continue to documents" }).click();
    await page.locator("#document-file").setInputFiles({ name: "fictional.pdf", mimeType: "application/pdf", buffer: Buffer.from("Fictional demo document") });
    await page.locator("#add-document").click();
    await page.getByRole("button", { name: "Review and save profile" }).click();
    await page.getByRole("button", { name: "Save demo profile and generate QR" }).click();
    await page.getByRole("heading", { name: "Your fictional DrivePass QR view" }).waitFor();

    await page.goto(origin + "/#home");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("button", { name: "Français" }).click();
    await page.getByText("Une entreprise mondiale émergente", { exact: true }).waitFor();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByText("Une entreprise mondiale émergente", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Langue" }).click();
    await page.getByRole("button", { name: "English" }).click();
    if (width === 390) {
      for (const [choice, buttonName, headline] of [["Deutsch", "Sprache", "Ein aufstrebendes globales Unternehmen"], ["Español", "Idioma", "Una empresa global emergente"], ["Português", "Idioma", "Uma empresa global emergente"]]) {
        await page.getByRole("button", { name: "Language" }).click();
        await page.getByRole("button", { name: choice }).click();
        await page.getByText(headline, { exact: true }).waitFor();
        await page.getByRole("button", { name: buttonName }).click();
        await page.getByRole("button", { name: "English" }).click();
      }
    }
    await page.getByRole("button", { name: "Simulate Corporate Video" }).click();
    await page.getByRole("button", { name: "Stop Simulation", pressed: true }).waitFor();

    const payloads = [];
    let sendSuccess = true;
    await page.route("https://formsubmit.co/ajax/**", async (route) => {
      payloads.push(route.request().postDataJSON());
      await route.fulfill({ status: sendSuccess ? 200 : 500, json: { success: sendSuccess } });
    });

    await page.goto(origin + "/digital-services.html");
    await page.getByRole("heading", { name: "Kosivira Digital Services", exact: true }).waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Service page must fit the viewport");
    await page.screenshot({ path: "review-screenshots/services-" + width + ".png", animations: "disabled" });
    const portfolio = page.locator("#portfolio");
    const portfolioImages = portfolio.locator("img");
    assert.equal(await portfolioImages.count(), 7);
    for (const img of await portfolioImages.all()) assert(await img.evaluate(async (image) => { image.loading = "eager"; await image.decode(); return image.naturalWidth > 0; }));
    assert.equal(await portfolio.getByRole("link", { name: /^View Project/ }).count(), 6);
    await portfolio.getByRole("heading", { name: "Ageno Mining" }).waitFor();
    assert.equal(await portfolio.getByRole("link", { name: /Ageno Mining/ }).count(), 0);
    assert.equal(await portfolio.getByRole("link", { name: /View Website.*Innoeki/ }).getAttribute("href"), "https://innoekiclothingsinternational.it.com/");
    if (width === 1440) await portfolio.screenshot({ path: "review-screenshots/services-portfolio-1440.png", animations: "disabled" });
    await page.getByText("Can you improve an existing website?", { exact: true }).click();
    await page.getByText(/Include your site link/).waitFor();
    await page.getByRole("link", { name: "Book a consultation" }).click();
    assert.equal(await page.getByLabel("Enquiry type").inputValue(), "Book a consultation");
    await page.getByLabel("Full name").fill("Preview check");
    await page.getByLabel("Email", { exact: true }).fill("preview@example.com");
    await page.getByLabel("Preferred timeline").fill("Two weeks");
    await page.getByLabel("Estimated budget and currency").fill("NGN 100000");
    await page.getByLabel("Project requirements").fill("Preview verification only");
    sendSuccess = false;
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await page.getByRole("alert").filter({ hasText: "could not be sent" }).waitFor();
    assert.equal(await page.getByLabel("Preferred timeline").inputValue(), "Two weeks");
    sendSuccess = true;
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await page.getByText("Your enquiry was submitted.").waitFor();
    assert.equal(payloads.at(-1).type, "Book a consultation");
    assert.equal(payloads.at(-1).budget, "NGN 100000");

    await page.goto(origin + "/#partner");
    const partnership = page.locator("#partner");
    await partnership.getByLabel(/full name/i).fill("Preview check");
    await partnership.getByLabel(/^email/i).fill("preview@example.com");
    await partnership.getByLabel(/partnership type/i).selectOption("Grants");
    await partnership.getByLabel(/message/i).fill("Preview partnership integration verification");
    await partnership.getByRole("button", { name: /submit partnership/i }).click();
    await page.waitForFunction(() => document.querySelector("#partner form")?.textContent?.match(/thank you|submitted|successfully|has been sent/i));
    assert.equal(payloads.at(-1).partnership_type, "Grants");

    const newsroom = page.locator("#news");
    await newsroom.getByRole("button", { name: "Energy", exact: true }).click();
    await newsroom.getByRole("button", { name: /Read article.*Renewable Energy/ }).click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    await page.getByText("Online subscriptions are currently unavailable.").waitFor();
    await page.locator("footer").screenshot({ path: "review-screenshots/footer-" + width + ".png", animations: "disabled" });
    assert.deepEqual(errors, []);
    console.log("Passed homepage, responsive width, filters, dialogs, language, simulation, demos and both form contracts at " + width + "px.");
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
