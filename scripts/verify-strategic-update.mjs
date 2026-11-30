import assert from "node:assert/strict";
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
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Building the Golden Horizon of Industry" }).waitFor();
    await page.getByRole("link", { name: "Explore Our Services" }).first().waitFor();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Homepage must fit the viewport");
    const navbar = page.locator("header");
    if (width < 1280) await navbar.getByRole("button", { name: "Menu" }).click();
    await navbar.getByText("Our Businesses", { exact: true }).click();
    await navbar.getByRole("link", { name: "Industries" }).click();
    await page.getByText("23 of 23 sectors").waitFor();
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
    assert.equal(await demos.count(), 4);
    for (const link of await demos.all()) {
      const href = await link.getAttribute("href");
      const response = await page.request.get(new URL(href, origin).href);
      assert(response.ok(), href);
      assert.match(await response.text(), /<title>[^<]*(DetectAid|Connect|DrivePass)/i);
    }

    await page.goto(origin + "/#home");
    await page.getByRole("button", { name: "Language" }).click();
    await page.getByRole("button", { name: "Français" }).click();
    await page.getByText("Une entreprise mondiale émergente", { exact: true }).waitFor();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByText("Une entreprise mondiale émergente", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Langue" }).click();
    await page.getByRole("button", { name: "English" }).click();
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
    assert.equal(payloads.at(-1).type, "Grants");

    const newsroom = page.locator("#news");
    await newsroom.getByRole("button", { name: "Energy", exact: true }).click();
    await newsroom.getByRole("button", { name: /Read article.*Renewable Energy/ }).click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    await page.getByText("Online subscriptions are currently unavailable.").waitFor();
    assert.deepEqual(errors, []);
    console.log("Passed homepage, responsive width, filters, dialogs, language, simulation, demos and both form contracts at " + width + "px.");
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
