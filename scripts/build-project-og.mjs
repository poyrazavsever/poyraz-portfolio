/**
 * Share images (1200 x 630) for the project pages, taken from the cover each
 * page already shows. Run the site first, then:
 *   node scripts/build-project-og.mjs http://localhost:3000 [slug ...]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const [base = "http://localhost:3000", ...only] = process.argv.slice(2);
const out = fileURLToPath(new URL("../public/og/projects", import.meta.url));

async function main() {
  fs.mkdirSync(out, { recursive: true });
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const slugs = only.length
    ? only
    : [...new Set([...sitemap.matchAll(/\/en\/projects\/([\w-]+)</g)].map((match) => match[1]))];

  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    args: ["--hide-scrollbars"],
  });
  const worker = async () => {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    // Without scripts the page stays exactly as the server sent it.
    await page.setJavaScriptEnabled(false);
    await page.setViewport({ width: 1240, height: 700 });
    for (let slug = slugs.shift(); slug; slug = slugs.shift()) {
      await page.goto(`${base}/en/projects/${slug}`, { waitUntil: "domcontentloaded" });
      await page.evaluate(async () => {
        const cover = document.querySelector("[data-project-cover] > div");
        document.body.replaceChildren(cover);
        cover.style.cssText =
          "position:fixed;inset:0 auto auto 0;width:1200px;height:630px;aspect-ratio:auto;border-radius:0;z-index:99";
        for (const image of cover.querySelectorAll("img")) {
          image.sizes = "1200px";
          image.loading = "eager";
        }
        await Promise.all([...cover.querySelectorAll("img")].map((image) => image.decode()));
      });
      await page.screenshot({
        path: path.join(out, `${slug}.jpg`),
        type: "jpeg",
        quality: 84,
        clip: { x: 0, y: 0, width: 1200, height: 630 },
      });
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  await browser.close();
}

main();
