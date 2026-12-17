// Render fallback assets from the real scene (start the local app first).
import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch();
const frames = new Map();
const ecosystemOnly = process.argv.includes("--ecosystem");
try {
  const page = await browser.newPage({
    viewport: { width: 1700, height: 1000 },
    deviceScaleFactor: 1.5,
  });
  await page.goto("http://localhost:3000/");
  // Center the full 85:66 frame, including the edges outside the hero crop.
  await page.addStyleTag({
    content: `
      .navbar,.hero-copy,.hero-bottom,nextjs-portal {visibility:hidden!important}
      .hero-universe {width:1020px;left:50%}
      .ecosystem-scene {width:680px}
      html {scroll-behavior:auto!important}
    `,
  });
  if (!ecosystemOnly) {
    await page.locator(".hero .scene-ready").waitFor({ timeout: 30000 });
    await page.waitForTimeout(1100);
    frames.set("universe", await page.locator(".hero canvas").screenshot());
  }
  // Isolate the canvas from the page lighting, which is also applied to
  // the stills at runtime. Frame the same 4:3 view on every export.
  await page.addStyleTag({
    content: `
    html,body,main,.ecosystem-section { background:transparent!important; }
    .ecosystem-scene { height:510px; animation:none!important; }
    .ecosystem-scene::before, .ecosystem-section::after {display:none}
    .ecosystem-art {mask:none}
  `,
  });
  const scene = page.locator(".ecosystem-scene");
  await scene.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.locator(".ecosystem-art.scene-ready").waitFor();
  await page.waitForTimeout(850);
  const capture = () =>
    scene.locator("canvas").screenshot({ omitBackground: true });
  frames.set("overview", await capture());
  for (const [id, name] of [
    ["technology", "Neto Tech"],
    ["digital", "Neto Digital"],
    ["platform", "Neto Group App"],
  ]) {
    await page.getByRole("tab", { name }).click();
    await scene.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(4000);
    frames.set(id, await capture());
  }
} finally {
  await browser.close();
}

// Wait until all frames are captured before replacing imported assets in dev.
for (const [id, frame] of frames) {
  await sharp(frame)
    .webp({ quality: 94, smartSubsample: true })
    .toFile(`public/images/universe/${id}-cinematic.webp`);
}
if (!ecosystemOnly)
  await sharp("public/images/universe/universe-cinematic.webp")
    .png()
    .toFile("public/images/universe/social-universe.png");
console.log(`Rendered ${frames.size} scene fallback assets`);
