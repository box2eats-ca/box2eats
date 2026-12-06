// Scrape real copy + images from the live box2fit.com pages into
// web/content/pages/<slug>.json and web/public/img/<slug>/.
// Run: PLAYWRIGHT_BROWSERS_PATH=./.playwright-browsers node scripts/scrape-live.mjs
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { createWriteStream, existsSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

const PAGES = [
  ["home", "https://box2fit.com/"],
  ["classes", "https://box2fit.com/pages/all-classes"],
  ["kids-boxing", "https://box2fit.com/pages/kids-boxing"],
  ["youth-program", "https://box2fit.com/pages/youth-boxing-at-box2fit"],
  ["fitness-boxing", "https://box2fit.com/pages/fitness-boxing"],
  ["she-hits", "https://box2fit.com/pages/she-hits-womens-boxing"],
  ["personal-training", "https://box2fit.com/pages/personal-training"],
  ["technical-boxing", "https://box2fit.com/pages/technical-boxing-training"],
  ["punch-out-parkinsons", "https://box2fit.com/pages/punch-out-parkinson-s"],
  ["beast-camp", "https://box2fit.com/pages/beast-camp"],
  ["schedule", "https://box2fit.com/pages/our-schedule"],
  ["box2eats", "https://box2fit.com/pages/box2fit-training-programs"],
  ["online", "https://box2fit.com/pages/box-2-fit-online-on-demand"],
  ["contact", "https://box2fit.com/pages/contact-us"],
];

const ROOT = path.resolve(process.cwd());
const IMG_ROOT = path.join(ROOT, "web", "public", "img");
const CONTENT_ROOT = path.join(ROOT, "web", "content", "pages");

function isJunkImg(u) {
  if (!u || u.startsWith("data:")) return true;
  return /logo|icon|favicon|sprite|loading|spinner|placeholder|\.svg($|\?)/i.test(u);
}

async function download(url, dest) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok || !res.body) return false;
    await pipeline(res.body, createWriteStream(dest));
    return true;
  } catch {
    return false;
  }
}

const extract = () => {
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
  const bad = (el) => el.closest("header,footer,nav,.announcement-bar,[class*='header'],[class*='footer']");
  const root = document.querySelector("main") || document.body;

  const h1 = norm(document.querySelector("h1")?.textContent) || document.title;
  const metaDescription =
    document.querySelector('meta[name="description"]')?.getAttribute("content") || "";

  // ordered text blocks
  const blocks = [];
  root.querySelectorAll("h1,h2,h3,h4,p,li").forEach((el) => {
    if (bad(el)) return;
    const t = norm(el.textContent);
    if (!t || t.length < 2) return;
    const tag = el.tagName.toLowerCase();
    blocks.push({ tag, t });
  });

  // content images (img + large background-image)
  const imgs = new Set();
  root.querySelectorAll("img").forEach((img) => {
    if (bad(img)) return;
    let src = img.currentSrc || img.src || img.getAttribute("data-src") || "";
    if (img.srcset) {
      const first = img.srcset.split(",").map((s) => s.trim().split(" ")[0]).filter(Boolean).pop();
      if (first) src = first;
    }
    const r = img.getBoundingClientRect();
    if (src && r.width >= 120 && r.height >= 120) imgs.add(src.split("?")[0]);
  });
  document.querySelectorAll("*").forEach((el) => {
    if (bad(el)) return;
    const bg = getComputedStyle(el).backgroundImage;
    const m = bg && bg.match(/url\(["']?(.*?)["']?\)/);
    const r = el.getBoundingClientRect();
    if (m && m[1] && r.width >= 300 && r.height >= 200) imgs.add(m[1].split("?")[0]);
  });

  // embeds present
  const iframes = [...document.querySelectorAll("iframe")]
    .map((f) => f.src)
    .filter((s) => s && !s.startsWith("about:"));

  return { h1, metaDescription, blocks, images: [...imgs], iframes };
};

const run = async () => {
  await mkdir(CONTENT_ROOT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const summary = [];

  for (const [slug, url] of PAGES) {
    if (process.env.RESUME && existsSync(path.join(CONTENT_ROOT, `${slug}.json`))) {
      console.log("SKIP " + slug + " (already scraped)");
      continue;
    }
    try {
      // Retry goto — the site throttles bursts and is sometimes slow.
      let navigated = false;
      for (let attempt = 1; attempt <= 3 && !navigated; attempt++) {
        try {
          await page.goto(url, { waitUntil: "commit", timeout: 60000 });
          navigated = true;
        } catch (e) {
          if (attempt === 3) throw e;
          await page.waitForTimeout(3000 * attempt);
        }
      }
      // PageFly/Shopify render client-side; wait for content then settle.
      await page.waitForSelector("main, h1", { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(3500);
      // trigger lazy images / bg
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1200);
      await page.evaluate(() => window.scrollTo(0, 0));
      const data = await page.evaluate(extract);

      const dir = path.join(IMG_ROOT, slug);
      await mkdir(dir, { recursive: true });
      const localImages = [];
      let i = 0;
      for (const imgUrl of data.images.slice(0, 12)) {
        const abs = imgUrl.startsWith("//") ? "https:" + imgUrl : imgUrl;
        const ext = (abs.match(/\.(jpe?g|png|webp|avif|gif|mp4)/i)?.[1] || "jpg").toLowerCase();
        const name = `${String(i).padStart(2, "0")}.${ext}`;
        const ok = await download(abs, path.join(dir, name));
        if (ok) localImages.push(`/img/${slug}/${name}`);
        i++;
      }

      const out = {
        slug,
        url,
        title: data.h1,
        metaDescription: data.metaDescription,
        blocks: data.blocks,
        images: localImages,
        iframes: data.iframes,
      };
      await writeFile(path.join(CONTENT_ROOT, `${slug}.json`), JSON.stringify(out, null, 2));
      summary.push(`${slug}: ${data.blocks.length} blocks, ${localImages.length} imgs, ${data.iframes.length} iframes`);
      console.log("OK  " + summary[summary.length - 1]);
    } catch (e) {
      console.log(`FAIL ${slug}: ${e.message}`);
      summary.push(`${slug}: FAILED ${e.message}`);
    }
    await page.waitForTimeout(1500); // be gentle between pages
  }

  await browser.close();
  await writeFile(path.join(CONTENT_ROOT, "_summary.txt"), summary.join("\n"));
  console.log("\nDone.");
};

run();
