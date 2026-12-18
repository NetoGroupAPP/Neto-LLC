import { test, expect } from "@playwright/test";

test("contact readiness discloses only a non-cacheable configuration flag", async ({
  request,
}) => {
  const response = await request.get("/api/contact?availability");
  expect(response.status()).toBe(200);
  expect(response.headers()["cache-control"]).toContain("no-store");
  expect(await response.json()).toEqual({ configured: false });
});

for (const path of ["/#contact", "/contact?interest=partnership#contact"]) {
  test(`unconfigured contact offers direct alternatives before submission on ${path}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.locator(".contact-form").scrollIntoViewIfNeeded();
    await expect(page.locator("#contact-guidance")).toContainText(
      "temporarily unavailable",
    );
    await expect(page.locator(".contact-guide a")).toHaveCount(3);
    await expect(page.locator(".contact-form")).toHaveAttribute(
      "aria-describedby",
      "contact-guidance",
    );
  });
}

test("mobile navigation and business links work without scripting", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  try {
    await page.goto("/");
    await expect(page.locator(".menu-toggle")).toBeHidden();
    await expect(page.locator(".hero-worlds")).toBeHidden();
    await expect(page.locator(".contact-form")).toBeHidden();
    await expect(
      page.getByText(/inquiry form requires JavaScript/),
    ).toBeVisible();
    await page.locator(".menu-directory").click();
    await expect(page.locator("#site-navigation")).toBeInViewport();
    await expect(page.locator(".contact-guide a")).toHaveCount(3);
    await page.locator("#site-navigation a").first().click();
    await expect(page).not.toHaveURL(/#site-navigation$/);
  } finally {
    await page.close();
  }
});

for (const width of [320, 1440]) {
  test(`footer returns to the top at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/about");
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect(page).toHaveURL(/#main$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });
}
