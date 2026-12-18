import { test, expect, type Page } from "@playwright/test";
import {
  productFeatures,
  productLinks,
  serviceGroups,
} from "../src/data/products";

async function matchesChapter(page: Page, index: number) {
  const f = productFeatures[index];
  const stage = page.locator(".product-stage");
  await expect(stage).toHaveAttribute("data-active-product", f.id);
  await expect(
    page.locator(".product-nav button[aria-pressed=true]"),
  ).toHaveText(f.label);
  await expect(page.locator(".product-feature.is-active h3")).toHaveText(
    f.title,
  );
  const img = stage.locator("img");
  await expect(img).toHaveAttribute("alt", f.alt);
  await expect
    .poll(() =>
      img.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      ),
    )
    .toBe(true);
  expect(
    decodeURIComponent(
      await img.evaluate((el: HTMLImageElement) => el.currentSrc),
    ),
  ).toContain(f.image);
}

for (const path of ["/?visual=static", "/products"]) {
  test(
    "instant jumps and direction changes keep chapter, image and controls together on " +
      path,
    async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const jump = async (steps: number[]) =>
        page.evaluate((steps) => {
          const articles = document.querySelectorAll("[data-feature]");
          for (const i of steps)
            articles[i].scrollIntoView({
              block: "center",
              behavior: "instant",
            });
        }, steps);
      for (const steps of [[0], [3], [0], [3, 0, 2, 1], [2, 1, 3, 0, 2]]) {
        await jump(steps);
        await matchesChapter(page, steps.at(-1)!);
        await expect(page.locator(".product-stage")).toBeInViewport();
      }
      for (const [width, height] of [
        [768, 1024],
        [1440, 720],
        [1280, 880],
      ]) {
        await page.setViewportSize({ width, height });
        const current = await page
          .locator("[data-feature]")
          .evaluateAll((els) =>
            els.findIndex(
              (el) =>
                el.getBoundingClientRect().bottom >
                (innerHeight +
                  document.querySelector(".navbar")!.clientHeight +
                  document
                    .querySelector(".product-nav")!
                    .getBoundingClientRect().height) /
                  2,
            ),
          );
        await matchesChapter(page, current < 0 ? 3 : current);
      }
    },
  );
}

test("chapter controls navigate directly and support arrow keys, Home and End", async ({
  page,
}) => {
  await page.goto("/products#app-features");
  const controls = page.locator(".product-nav button");
  await controls.nth(2).click();
  await matchesChapter(page, 2);
  for (const [key, index] of [
    ["End", 3],
    ["ArrowRight", 0],
    ["ArrowLeft", 3],
    ["Home", 0],
  ] as const) {
    await page.keyboard.press(key);
    await matchesChapter(page, index);
    await expect(controls.nth(index)).toBeFocused();
    const header = await page.locator(".navbar").boundingBox();
    expect((await controls.nth(index).boundingBox())!.y).toBeGreaterThanOrEqual(
      header!.height - 1,
    );
    await expect(
      page.locator(".product-feature.is-active h3"),
    ).toBeInViewport();
  }
});

test("mobile swipes select features while vertical gestures scroll the page", async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await page.goto("/products");
  await page.evaluate(() => document.fonts.ready);
  // Finish positioning before recording the vertical offset of a swipe.
  await page
    .locator("#app-features")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const stage = page.locator(".product-stage");
  await matchesChapter(page, 0);
  const session = await page.context().newCDPSession(page);
  async function swipe(dx: number, dy: number) {
    const bounds = (await stage.boundingBox())!;
    for (const t of [0, 0.33, 0.67, 1])
      await session.send("Input.dispatchTouchEvent", {
        type: t === 0 ? "touchStart" : "touchMove",
        touchPoints: [
          {
            x: bounds.x + bounds.width / 2 + t * dx,
            y: bounds.y + bounds.height / 2 + t * dy,
          },
        ],
      });
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  }
  const initial = await page.evaluate(() => scrollY);
  await swipe(-120, 3);
  await matchesChapter(page, 1);
  await swipe(105, 0);
  await matchesChapter(page, 0);
  expect(await page.evaluate(() => scrollY)).toBe(initial);
  await swipe(1, -95);
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeGreaterThan(initial);
  await matchesChapter(page, 0);
  await expect(page.locator(".phone-sticky")).not.toHaveCSS(
    "position",
    "sticky",
  );
  await page.close();
});

test("reduced motion preserves service links, genuine gallery and Android download", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  const images: string[] = [];
  page.on("request", (req) => {
    if (req.resourceType() === "image")
      images.push(decodeURIComponent(req.url()));
  });
  await page.goto("/products");
  await page.locator(".product-stage img").waitFor({ state: "attached" });
  expect(
    images.some((url) => /app-(travel|profile|rewards)\.webp/.test(url)),
  ).toBe(false);
  await page.getByRole("button", { name: "Rewards", exact: true }).click();
  await matchesChapter(page, 2);
  await expect(page.locator(".product-stage img")).toHaveCSS(
    "animation-name",
    "none",
  );
  for (const [label, href] of serviceGroups.flatMap((g) => g.links))
    await expect(
      page
        .locator(".service-map")
        .getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", productLinks.website + href);
  await expect(page.locator(".app-badge")).toHaveAttribute(
    "href",
    productLinks.googlePlay,
  );
  await expect(
    page.locator('#products a[href="#"], #products a[href*="apps.apple.com"]'),
  ).toHaveCount(0);
  await expect(
    page.locator(".app-download-links .inline-link"),
  ).toHaveAttribute("href", "https://netogroup.ai/");
  expect(images.some((url) => url.includes("/products/gallery/"))).toBe(false);
  const entry = page.getByRole("link", { name: "Enlarge Travel screenshot" });
  await entry.click();
  const viewer = page.getByRole("dialog", { name: "App screenshots" });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator("img")).toHaveAttribute(
    "alt",
    productFeatures[1].alt,
  );
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).toHaveAttribute(
    "alt",
    productFeatures[2].alt,
  );
  await viewer.locator("img").evaluate((el: HTMLImageElement) => el.decode());
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(entry).toBeFocused();
});
