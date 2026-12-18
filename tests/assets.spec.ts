import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { materials } from "../src/components/universe/materials";

test("campaign masters retain the approved aspect ratios and resolution", async () => {
  const masters = [
    ...Object.values(materials).map(
      ({ image }) => ["planets/" + image, 1200, 1200] as const,
    ),
    ["universe/neto-universe", 1600, 900],
    ["atmosphere/shared-vision", 1664, 936],
    ["atmosphere/future-horizon", 1904, 816],
    ...[
      "software-engineering",
      "artificial-intelligence",
      "creative-production",
      "digital-growth",
      "mobile-products",
      "connected-services",
    ].map((name) => ["capabilities/" + name, 1280, 720] as const),
  ] as const;
  for (const [file, width, height] of masters) {
    expect(
      await sharp("public/images/" + file + ".webp").metadata(),
      file,
    ).toMatchObject({ width, height, format: "webp" });
  }
});

for (const width of [390, 1440]) {
  test(
    "static campaign art loads responsively at " + width + "px",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const requests: string[] = [];
      page.on("request", (r) => requests.push(decodeURIComponent(r.url())));
      await page.goto("/?visual=static");
      await page
        .locator(".hero .universe-fallback")
        .evaluate((img: HTMLImageElement) => img.decode());
      expect(
        requests.filter(
          (url) =>
            /(technology|digital|platform)-cinematic/.test(url) &&
            Number(new URL(url).searchParams.get("w")) > 128,
        ),
      ).toEqual([]);
      await page
        .locator("#ecosystem")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await expect(page.locator(".world-posters img")).toHaveCount(4);
      const art = page.locator(
        ".shared-light, .world-posters img, .disciplines img, .horizon img",
      );
      await expect(art).toHaveCount(12);
      for (const image of await art.all()) {
        const source = await image.evaluate(async (img: HTMLImageElement) => {
          img.scrollIntoView({ behavior: "instant", block: "center" });
          await img.decode();
          return {
            loading: img.loading,
            size: Number(new URL(img.currentSrc).searchParams.get("w")),
            width: img.naturalWidth,
          };
        });
        expect(source.loading).toBe("lazy");
        expect(source.width).toBeGreaterThan(0);
        expect(source.size).toBeGreaterThan(0);
        if (width === 390) expect(source.size).toBeLessThanOrEqual(750);
      }
      expect(
        requests.filter((url) => url.includes("/images/planets/")),
      ).toEqual([]);
    },
  );
}
