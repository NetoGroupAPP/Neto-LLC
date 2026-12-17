import { test, expect } from "@playwright/test";
import { Vector3 } from "three";
import {
  JourneyCamera,
  orbitPoint,
  paths,
} from "../src/components/universe/journey";
import { ventures } from "../src/data/ventures";

test("camera flights stay clear of every world and resume at the interrupted pose", () => {
  const bodies = [
    { center: new Vector3(), radius: 1.89 },
    ...paths.map((path) => ({
      center: orbitPoint(path, path.phase),
      radius: path.radius,
    })),
  ];
  const states = [undefined, ...paths.map((path) => path.id)];
  for (const aspect of [0.78, 4 / 3, 1.75]) {
    let closest = Infinity;
    const camera = new JourneyCamera();
    for (const from of states) {
      for (const to of states) {
        if (from === to) continue;
        camera.update(from, aspect, 2);
        const start = camera.position.clone();
        camera.update(to, aspect, 0.02);
        expect(camera.position.distanceTo(start)).toBeLessThan(0.005);
        for (let frame = 0; frame < 95; frame++) {
          camera.update(to, aspect, 1 / 60);
          for (const body of bodies) {
            closest = Math.min(
              closest,
              camera.position.distanceTo(body.center) - body.radius,
            );
          }
        }
        const settled = camera.position.clone();
        expect(settled.distanceTo(start)).toBeGreaterThan(1);
        camera.update(to, aspect, 0.3);
        expect(camera.position.distanceTo(settled)).toBeLessThan(0.001);
      }
    }
    expect(closest).toBeGreaterThan(0.1);
    for (const id of [
      "digital",
      "technology",
      "platform",
      undefined,
      "technology",
    ] as const) {
      const position = camera.position.clone(),
        rotation = camera.rotation.clone(),
        lights = camera.lights.clone();
      camera.update(id, aspect, 0);
      expect(camera.position.distanceTo(position)).toBe(0);
      expect(camera.rotation.angleTo(rotation)).toBeLessThan(0.00001);
      expect(camera.lights.distanceTo(lights)).toBe(0);
      camera.update(id, aspect, 0.41);
    }
    camera.update("technology", aspect, 1.3);
    expect(camera.lights.toArray()).toEqual([1, 0, 0]);
  }
});

test("overview, venture links, buttons and keyboard form a complete journey", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#ecosystem");
  const section = page.locator("#ecosystem");
  const overview = section.getByRole("button", { name: /overview/i });
  const next = section.getByRole("button", { name: "Next venture" });
  const previous = section.getByRole("button", { name: "Previous venture" });
  await expect(overview).toHaveAttribute("aria-pressed", "true");
  const height = await section.evaluate((el) => el.clientHeight);
  for (const venture of ventures) {
    await next.click();
    await expect(
      section.getByRole("tab", { name: venture.name }),
    ).toHaveAttribute("aria-selected", "true");
    const panel = section.getByRole("tabpanel");
    await expect(panel.getByRole("heading")).toHaveText(venture.title);
    await expect(panel.getByRole("listitem")).toHaveText([
      ...venture.capabilities,
    ]);
    await expect(panel.getByRole("link")).toHaveAttribute("href", venture.url);
    expect(await section.evaluate((el) => el.clientHeight)).toBe(height);
  }
  await overview.click();
  await expect(section.getByRole("tabpanel")).toHaveCount(0);
  await previous.click();
  await expect(section).toHaveAttribute("data-world", "platform");
  const app = section.getByRole("tab", { name: "Neto Group App" });
  await app.press("ArrowRight");
  await expect(section.getByRole("tab", { name: "Neto Tech" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(app).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(overview).toBeFocused();
  await expect(section).toHaveAttribute("data-world", "overview");
  await expect(section.locator("canvas")).toHaveCount(0);
});

test("rapid changes reach the last world, and context loss keeps that selection", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/#ecosystem");
  const section = page.locator("#ecosystem");
  const canvas = section.locator(".scene-ready canvas");
  await expect(canvas).toBeVisible({ timeout: 20000 });
  for (const v of ventures) {
    await section.getByRole("tab", { name: v.name }).click();
    await page.waitForTimeout(140);
  }
  await expect(section.getByRole("tabpanel")).toContainText(ventures[2].title);
  await page.waitForTimeout(1800);
  await canvas.evaluate((el: HTMLCanvasElement) =>
    el.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),
  );
  await expect(section.locator("canvas")).toHaveCount(0);
  await expect(section.locator(".universe-fallback")).toHaveAttribute(
    "src",
    /platform-cinematic/,
  );
  await section.getByRole("button", { name: /overview/i }).click();
  await expect(section).toHaveAttribute("data-world", "overview");
  await section.getByRole("button", { name: "Start with Neto Tech" }).click();
  await expect(section.getByRole("tabpanel")).toContainText(ventures[0].title);
  expect(errors).toEqual([]);
});

test("mobile swipes in both directions preserve vertical scrolling and the fallback", async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  await page.goto("/#ecosystem");
  const section = page.locator("#ecosystem");
  const scene = section.locator(".ecosystem-scene");
  await scene.scrollIntoViewIfNeeded();
  const cdp = await page.context().newCDPSession(page);
  async function swipe(dx: number, dy: number) {
    const { x, y, width, height } = (await scene.boundingBox())!;
    const point = (t: number) => [
      { x: x + width / 2 + t * dx, y: y + height / 2 + t * dy },
    ];
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: point(0),
    });
    for (const t of [0.33, 0.67, 1])
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: point(t),
      });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  }
  await swipe(-110, 4);
  await expect(section).toHaveAttribute("data-world", "technology");
  await swipe(-100, 0);
  await expect(section).toHaveAttribute("data-world", "digital");
  await swipe(120, 5);
  await expect(section).toHaveAttribute("data-world", "technology");
  const before = await page.evaluate(() => scrollY);
  await swipe(-60, -114);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
  await expect(section).toHaveAttribute("data-world", "technology");
  await expect(section.locator("canvas")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.close();
});

test("every venture and its website are available without JavaScript", async ({
  browser,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  const section = page.locator("#ecosystem");
  await expect(section.getByRole("button")).toHaveCount(0);
  for (const v of ventures) {
    await expect(section.getByRole("heading", { name: v.title })).toBeVisible();
    await expect(section.getByRole("link", { name: v.cta })).toHaveAttribute(
      "href",
      v.url,
    );
  }
  await page.close();
});

for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  test(`scroll visits each world before releasing the showcase at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/?visual=static#ecosystem");
    const section = page.locator("#ecosystem");
    const header = section.locator(".journey-header");
    const product = page.locator("#products");
    await expect(section).toHaveAttribute("data-guided", "");
    await section.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await expect(section).toHaveAttribute("data-world", "overview");
    const start = (await header.boundingBox())!.y;
    const step = Math.round(height * 0.8);
    for (const venture of ventures) {
      await page.mouse.wheel(0, step);
      await expect(section).toHaveAttribute("data-world", venture.id);
      await expect(
        section.getByRole("tabpanel").getByRole("heading"),
      ).toHaveText(venture.title);
      await expect(
        section.getByRole("tabpanel").getByRole("link"),
      ).toBeInViewport({ ratio: 1 });
      expect(Math.abs((await header.boundingBox())!.y - start)).toBeLessThan(2);
      await expect(product).not.toBeInViewport();
    }
    await page.mouse.wheel(0, step);
    await expect(product).toBeInViewport();
    await expect(section).toHaveAttribute("data-world", "platform");
    for (const world of ["platform", "digital", "technology", "overview"]) {
      await page.mouse.wheel(0, -step);
      await expect(section).toHaveAttribute("data-world", world);
      await expect(product).not.toBeInViewport();
    }
    await section.getByRole("tab", { name: "Neto Digital" }).click();
    await page.mouse.wheel(0, step);
    await expect(section).toHaveAttribute("data-world", "platform");
    await section.getByRole("button", { name: /overview/i }).click();
    await page.mouse.wheel(0, step);
    await expect(section).toHaveAttribute("data-world", "technology");
  });
}

test("a short viewport or reduced motion keeps direct controls without pinning", async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/?visual=static#ecosystem");
  const section = page.locator("#ecosystem");
  await section.getByRole("tab", { name: "Neto Digital" }).click();
  await expect(section).toHaveAttribute("data-world", "digital");
  await expect(section).not.toHaveAttribute("data-guided", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(section).not.toHaveAttribute("data-guided", "");
  await expect(section.locator(".journey")).toHaveCSS("position", "static");
  expect((await section.boundingBox())!.height).toBeLessThan(900);
  await page.mouse.wheel(0, 900);
  await expect(page.locator("#products")).toBeInViewport();
  await expect(section).toHaveAttribute("data-world", "digital");
});

test("direct links below the journey keep their destination after hydration", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?visual=static#products");
  await expect(page.locator("#ecosystem")).toHaveAttribute("data-guided", "");
  await expect(page.locator("#products .section-top")).toBeInViewport();
  await expect(page.locator("#ecosystem .journey-header")).not.toBeInViewport();
});
