import { test, expect } from "@playwright/test";
test("canonical host redirect preserves path and query", async ({
  request,
}) => {
  const response = await request.get("/about?source=host-test", {
    headers: { host: "www.netollc.com" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(
    "https://netollc.com/about?source=host-test",
  );
});
test("all local navigation targets and declared images resolve", async ({
  page,
  request,
}) => {
  for (const path of [
    "/",
    "/about",
    "/ecosystem",
    "/products",
    "/work",
    "/contact",
    "/privacy",
    "/legal",
  ]) {
    await page.goto(`${path}?visual=static`);
    const links = await page
      .locator("a[href]")
      .evaluateAll((nodes) =>
        nodes
          .map((n) => n.getAttribute("href")!)
          .filter((h) => h.startsWith("#")),
      );
    for (const href of links)
      expect(await page.locator(href).count(), `${path}: ${href}`).toBe(1);
    const images = await page
      .locator("img[src]")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("src")!));
    for (const src of new Set(images))
      expect((await request.get(src)).status(), src).toBe(200);
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toBe(`https://netollc.com${path === "/" ? "" : path}`);
  }
});
test("small screens use distinct rendered worlds and no WebGL", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".webgl-layer")).toHaveCount(0);
  const image = page.locator(".ecosystem-art .universe-fallback");
  for (const [name, id] of [
    ["Neto Tech", "technology"],
    ["Neto Digital", "digital"],
    ["Neto Group App", "platform"],
  ]) {
    await page.getByRole("tab", { name }).click();
    await expect(image).toHaveAttribute("src", new RegExp(`${id}-cinematic`));
  }
});
test("camera changes the rendered view when selecting a world", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.locator("#ecosystem").scrollIntoViewIfNeeded();
  const canvas = page.locator(".ecosystem-scene canvas");
  await expect(canvas).toBeVisible({ timeout: 20000 });
  await page.getByRole("tab", { name: "Neto Tech" }).click();
  await page.waitForTimeout(1800);
  const tech = await canvas.screenshot();
  await page.getByRole("tab", { name: "Neto Digital" }).click();
  await page.waitForTimeout(1800);
  const digital = await canvas.screenshot();
  expect(tech.equals(digital)).toBe(false);
  expect(errors).toEqual([]);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 250);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(before);
});
test("owned work is published without invented client projects", async ({
  page,
}) => {
  await page.goto("/work?visual=static");
  await expect(page.locator(".featured-work")).toBeVisible();
  await expect(page.locator(".owned-site")).toHaveCount(2);
  await expect(page.locator(".project-grid")).toHaveCount(0);
  await expect(page.getByText("OWN PRODUCT / MOBILE PLATFORM")).toBeVisible();
});
test("about content is distinct and legal pages are linked", async ({
  page,
}) => {
  await page.goto("/about?visual=static");
  await expect(page.locator(".company-ventures a")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { name: "Start with the actual need." }),
  ).toBeVisible();
  await expect(page.locator('footer a[href="/privacy"]')).toBeVisible();
  await expect(page.locator('footer a[href="/legal"]')).toBeVisible();
});

for (const width of [390, 768, 1920]) {
  test(`all pages remain accessible at ${width}px`, async ({ page }) => {
    const { default: AxeBuilder } = await import("@axe-core/playwright");
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1024 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of [
      "/",
      "/about",
      "/ecosystem",
      "/products",
      "/work",
      "/contact",
      "/privacy",
      "/legal",
    ]) {
      await page.goto(`${route}?visual=static`);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations, route).toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      ).toBe(true);
    }
  });
}
