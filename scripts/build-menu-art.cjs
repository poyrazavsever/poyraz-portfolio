/**
 * Renders the "Accounts" and "Content" visuals of the menus: glossy app tiles over
 * the site's pixel art. Usage: node scripts/build-menu-art.cjs
 */
const fs = require("node:fs");
const path = require("node:path");
const puppeteer = require("puppeteer");

const ROOT = path.join(__dirname, "..");
const pixels = (name) =>
  `data:image/png;base64,${fs.readFileSync(path.join(ROOT, `public/projects/pixels/${name}.png`), "base64")}`;

/** [icon, tile background, icon colour, x%, y%, size, tilt] */
const ART = {
  follow: {
    background: "brand",
    tiles: [
      ["mdi:youtube", "#ff2a2a,#d90b0b", "fff", 50, 50, 210, -6],
      ["mdi:instagram", "#feda75,#d62976 55%,#4f5bd5", "fff", 20, 34, 138, -14],
      ["ic:baseline-tiktok", "#2b2b30,#050506", "fff", 80, 32, 138, 12],
      ["ri:twitter-x-fill", "#34343a,#0b0b0d", "fff", 23, 82, 112, 9],
      ["mdi:linkedin", "#2d8be0,#0a5cab", "fff", 78, 80, 118, -9],
    ],
  },
  writing: {
    background: "supabase-youtube",
    tiles: [
      ["lucide:pen-line", "#ffffff,#dedee3", "111", 50, 50, 210, -6],
      ["simple-icons:substack", "#ff8a4c,#f2570f", "fff", 20, 32, 128, -12],
      ["lucide:rss", "#ffb347,#f26b0f", "fff", 80, 34, 128, 12],
      ["bi:medium", "#34343a,#0b0b0d", "fff", 22, 82, 116, 9],
      ["lucide:newspaper", "#3f86ff,#0f4fe0", "fff", 78, 81, 118, -9],
    ],
  },
  code: {
    background: "ink",
    tiles: [
      ["mdi:github", "#34343c,#0b0b0d", "fff", 50, 50, 210, 6],
      ["simple-icons:substack", "#ff8a4c,#f2570f", "fff", 20, 32, 128, -12],
      ["bi:medium", "#ffffff,#dedee3", "111", 80, 34, 134, 13],
      ["simple-icons:behance", "#3f86ff,#0f4fe0", "fff", 22, 82, 124, 8],
      ["simple-icons:buymeacoffee", "#ffe34d,#ffc800", "111", 78, 81, 116, -10],
    ],
  },
};

(async () => {
  const browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 720, height: 436 });
  for (const [name, art] of Object.entries(ART)) {
    const tiles = await Promise.all(
      art.tiles.map(async ([icon, tile, color, x, y, size, tilt]) => {
        const url = `https://api.iconify.design/${icon.replace(":", "/")}.svg?color=%23${color}`;
        const svg = await (await fetch(url)).text();
        if (!svg.startsWith("<svg")) throw new Error(`Icon not found: ${icon}`);
        return `<i style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;border-radius:${size * 0.25}px;rotate:${tilt}deg;background:linear-gradient(160deg,${tile})">${svg}</i>`;
      }),
    );
    await page.setContent(`<style>
      body{margin:0;width:720px;height:436px;position:relative;overflow:hidden;background:url(${pixels(art.background)}) center/cover;image-rendering:pixelated}
      i{position:absolute;translate:-50% -50%;display:grid;place-items:center;
        box-shadow:inset 0 3px 2px #ffffff8c,inset 0 -8px 16px #0003,inset 0 0 0 1px #ffffff2e,0 26px 40px -14px #0009,0 6px 12px #0004}
      i::after{content:"";position:absolute;inset:3px 3px 52%;border-radius:inherit;background:linear-gradient(#ffffff52,#ffffff08)}
      svg{width:58%;height:58%;filter:drop-shadow(0 3px 4px #0003)}
    </style>${tiles.join("")}`);
    await page.screenshot({
      path: path.join(ROOT, `public/menu/${name}.webp`),
      type: "webp",
      quality: 88,
    });
  }
  await browser.close();
})();
