// Start the local app first. Capture the actual scene without the page's
// atmospheric lighting, which also runs on top of the fallback at runtime.
import { chromium } from "playwright";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
const base = process.env.RENDER_URL || "http://localhost:3000";
const browser = await chromium.launch();
const frames = new Map();
const ecosystemOnly = process.argv.includes("--ecosystem");
const dir = "public/images";
try {
  const page = await browser.newPage({
    viewport: { width: 1700, height: 1000 },
    deviceScaleFactor: 1.5,
  });
  page.on("pageerror", console.error);
  await page.goto(base);
  await page.addStyleTag({
    content: `
      .navbar,.hero-copy,.hero-bottom,nextjs-portal,.sky {visibility:hidden!important}
      html,body,main,.ecosystem-section {background:transparent!important}
      .about-section::before,.about-section::after,.product-section::before,
      .ecosystem-scene::before,.world-posters,.hero .universe-fallback {display:none!important}
      .home-story .hero-universe {width:1020px;left:50%;mix-blend-mode:normal}
      .home-story .universe-art {mask:none!important;animation:none!important}
      .ecosystem-scene {width:680px;height:510px;animation:none!important}
      html {scroll-behavior:auto!important}
    `,
  });
  const capture = (selector) =>
    page
      .locator(selector)
      .screenshot({ omitBackground: true, animations: "disabled" });
  if (!ecosystemOnly) {
    await page.locator(".hero .scene-ready").waitFor({ timeout: 30000 });
    await page.waitForTimeout(850);
    frames.set("universe", await capture(".hero canvas"));
  }
  await page
    .locator("#ecosystem")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.locator(".ecosystem-art.scene-ready").waitFor({ timeout: 30000 });
  await page.waitForTimeout(950);
  for (const id of ["overview", "technology", "digital", "platform"]) {
    if (id !== "overview") {
      await page.locator("#venture-tab-" + id).click();
      await page.waitForTimeout(3500);
    }
    if ((await page.locator("#ecosystem").getAttribute("data-world")) !== id)
      throw new Error("Unexpected camera state for " + id);
    frames.set(id, await capture(".ecosystem-scene canvas"));
  }

  // Use only the original approved handset. Perspective and the studio
  // backdrop are applied outside the screen, with no regenerated UI.
  if (!ecosystemOnly) {
    const stage = await browser.newPage({
      viewport: { width: 1600, height: 900 },
    });
    const asData = async (path, type) =>
      "data:image/" +
      type +
      ";base64," +
      (await readFile(path)).toString("base64");
    const phone = await asData(dir + "/products/app-home.webp", "webp");
    await stage.setContent(`<style>
      body{margin:0;background:black;display:grid;place-items:center;height:100vh;perspective:1800px}
      img{height:81%;max-height:740px;transform:rotateY(-21deg) rotateX(9deg) rotateZ(12deg);
      filter:drop-shadow(12px 0 2px #111) drop-shadow(0 20px 48px #30896340)}
      </style><img src="${phone}">`);
    await sharp(await stage.screenshot())
      .resize(1280, 720)
      .webp({ quality: 90 })
      .toFile(dir + "/capabilities/mobile-products.webp");
    const worlds =
      "data:image/png;base64," + frames.get("universe").toString("base64");
    const stars = await asData(dir + "/atmosphere/stars.svg", "svg+xml");
    await stage.setContent(`<style>
      body{margin:0;background:radial-gradient(ellipse at 73% 46%,#132036 0%,#080a10 38%,#06070a 76%);height:100vh}
      body::before{content:"";position:absolute;inset:0;background:url("${stars}");opacity:.44}
      img{position:absolute;width:62%;right:0;top:50%;transform:translateY(-50%)}
      </style><img src="${worlds}">`);
    const full = await stage.screenshot();
    await sharp(full)
      .webp({ quality: 89 })
      .toFile(dir + "/universe/neto-universe.webp");
    // Next ImageResponse accepts PNG for the embedded social image.
    await sharp(full)
      .resize(1200, 675)
      .png({ palette: true, quality: 94 })
      .toFile(dir + "/universe/social-universe.png");
  }
} finally {
  await browser.close();
}
for (const [id, frame] of frames) {
  // Black is neutral for the hero's lighten blend. The ecosystem
  // crossfades over a tinted sky and needs the full alpha channel.
  const image = sharp(frame);
  if (id === "universe") image.flatten({ background: "#000" });
  await image
    .webp({ quality: 88, smartSubsample: true })
    .toFile(`${dir}/universe/${id}-cinematic.webp`);
}
console.log(`Rendered ${frames.size} scene fallback assets`);
