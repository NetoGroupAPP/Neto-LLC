import { test, expect } from "@playwright/test";
import { ventures } from "../src/data/ventures";
import { productFeatures } from "../src/data/products";

test("company principles lead to the right world with keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?visual=static#about");
  const ecosystem = page.locator("#ecosystem");
  for (const venture of ventures) {
    const link = page
      .locator(".principles")
      .getByRole("link", { name: new RegExp(venture.name) });
    await link.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await link.press("Enter");
    const tab = ecosystem.getByRole("tab", { name: venture.name });
    await expect(tab).toBeFocused();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(tab).toBeInViewport();
    await expect(
      ecosystem.getByRole("tabpanel").getByRole("link"),
    ).toHaveAttribute("href", venture.url);
  }
});

for (const [width, height] of [
  [768, 1024],
  [1440, 900],
  [1920, 1080],
]) {
  test(`product stage follows reading position in both directions at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/?visual=static#products");
    const stage = page.locator(".product-stage");
    for (const i of [0, 1, 2, 3, 2, 1, 0]) {
      await page
        .locator(`[data-feature="${i}"]`)
        .evaluate((el) =>
          el.scrollIntoView({ behavior: "instant", block: "center" }),
        );
      await expect(stage).toHaveAttribute(
        "data-active-product",
        productFeatures[i].id,
      );
      await expect(stage.locator("img")).toHaveAttribute(
        "alt",
        productFeatures[i].alt,
      );
      await expect(stage).toHaveCSS("opacity", "1");
      await expect(stage).toBeInViewport();
    }
  });
}

test("the atmosphere responds to scrolling and stops when motion is reduced", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?visual=static");
  const planets = page.locator(".hero .universe-art");
  await page.evaluate(() => scrollTo({ top: 420, behavior: "instant" }));
  await expect
    .poll(() => planets.evaluate((el) => Number(getComputedStyle(el).opacity)))
    .toBeLessThan(0.85);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(planets).toHaveCSS("opacity", "1");
  await expect(page.locator(".horizon")).toHaveCSS("transform", "none");
  await expect(page.locator(".sky canvas")).toHaveCount(0);
});

test("without JavaScript every feature still has its real product artwork", async ({
  browser,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  await page.goto("/");
  await expect(page.locator(".phone-sticky")).toBeHidden();
  for (const feature of productFeatures) {
    await expect(
      page.locator(".product-proof").getByAltText(feature.alt),
    ).toBeVisible();
  }
  await expect(page.locator(".horizon")).toBeVisible();
  await page.close();
});
