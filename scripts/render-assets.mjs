import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../docs/assets/source/index.html");
const output = resolve(here, "../docs/assets/png");
const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch (error) {
  throw new Error(
    "Playwright 1.61.1 is required. Run npm ci in the directory that owns this script's dependency manifest, then retry. " +
    "Module lookup starts at scripts/ and walks up parent folders.",
    { cause: error },
  );
}

const assets = {
  cover: [1600, 520],
  architecture: [1600, 900],
  oauth: [1600, 900],
  storage: [1600, 900],
  lifecycle: [1600, 900],
  secrets: [1600, 900],
  deploy: [1600, 900],
  diagnose: [1600, 900],
  upstream: [1600, 900],
  "social-github": [1280, 640],
  "social-linkedin": [1280, 640],
};
const languages = ["pt", "en"];
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: 1600, height: 900 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  let desktopCount = 0;
  let mobileCount = 0;
  for (const [slug, [width, height]] of Object.entries(assets)) {
    for (const lang of languages) {
      await page.setViewportSize({ width, height });
      const url = pathToFileURL(source);
      url.search = new URLSearchParams({ asset: slug, lang }).toString();
      await page.goto(url.href, { waitUntil: "load" });
      await page.waitForFunction(() => document.querySelector("#artboard")?.dataset.ready === "true");
      await page.evaluate(() => document.fonts.ready);
      const actual = await page.locator("#artboard").evaluate((el) => ({
        width: el.offsetWidth,
        height: el.offsetHeight,
        title: document.title,
      }));
      if (actual.width !== width || actual.height !== height || !actual.title) {
        throw new Error(slug + "." + lang + ": expected " + width + "x" + height + ", got " + actual.width + "x" + actual.height);
      }

      const file = resolve(output, slug + "." + lang + ".png");
      await page.screenshot({ path: file, type: "png", animations: "disabled" });
      const bytes = await readFile(file);
      const pngWidth = bytes.readUInt32BE(16);
      const pngHeight = bytes.readUInt32BE(20);
      if (pngWidth !== width || pngHeight !== height) {
        throw new Error(slug + "." + lang + ": PNG is " + pngWidth + "x" + pngHeight + ", expected " + width + "x" + height);
      }
      desktopCount++;

      for (const mobileWidth of [320, 390]) {
        await page.setViewportSize({ width: mobileWidth, height: 844 });
        await page.goto(url.href, { waitUntil: "load" });
        await page.waitForFunction(() => document.querySelector("#artboard")?.dataset.ready === "true");
        const mobile = await page.evaluate(() => {
          const art = document.querySelector("#artboard");
          const walker = document.createTreeWalker(art, NodeFilter.SHOW_TEXT);
          let minTextSize = Infinity;
          let clippedText = false;
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent.trim() || node.parentElement.closest("[aria-hidden=true]")) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            const rectangles = [...range.getClientRects()].filter(rect => rect.width && rect.height);
            if (!rectangles.length) continue;
            minTextSize = Math.min(minTextSize, parseFloat(getComputedStyle(node.parentElement).fontSize));
            clippedText ||= rectangles.some(rect => rect.left < -1 || rect.right > window.innerWidth + 1);
          }
          return {
            overflows: document.documentElement.scrollWidth > window.innerWidth + 1,
            transformed: getComputedStyle(art).transform !== "none",
            minTextSize,
            clippedText,
          };
        });
        if (mobile.overflows || mobile.transformed || mobile.clippedText ||
            !Number.isFinite(mobile.minTextSize) || mobile.minTextSize < 12) {
          throw new Error(slug + "." + lang + ": mobile layout at " + mobileWidth +
            "px failed (" + JSON.stringify(mobile) + ")");
        }
        mobileCount++;
      }
    }
  }
  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
  console.log("Rendered " + desktopCount + " PNGs; verified " + mobileCount + " mobile viewports.");
  console.log("Dimensions: cover 1600x520; 8 editorial diagrams 1600x900; 2 social cards 1280x640.");
  console.log("Output: " + output);
} finally {
  await browser.close();
}
