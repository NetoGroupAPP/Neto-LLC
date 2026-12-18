import { expect, test, type Page } from "@playwright/test";

test("production policy excludes eval and retains the security headers", async ({
  request,
}) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
  expect(headers["content-security-policy"]).toContain("object-src 'none'");
  expect(headers["strict-transport-security"]).toMatch(/max-age=[1-9]/);
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
});
test("small menu fits a short phone and releases focus and scroll on desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/contact");
  await page.locator(".menu-toggle").click();
  const menu = page.getByRole("dialog");
  await expect(menu.getByRole("link").last()).toBeInViewport({ ratio: 1 });
  await expect(menu.getByRole("button")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link").last()).toBeFocused();
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(menu).toHaveCount(0);
  await expect(page.locator(".desktop-nav a").first()).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow-y", "hidden");
});
async function draft(page: Page) {
  await page.goto("/contact");
  await page.locator("#contact-name").fill("Test Person");
  await page.locator("#contact-email").fill("qa@example.com");
  await page.locator("#contact-organization").fill("Testing");
  await page.locator("#contact-interest").selectOption("general");
  await page
    .locator("#contact-message")
    .fill("Local draft for browser verification only.");
}
test("an expired form keeps the draft and starts a fresh timing window", async ({
  page,
}) => {
  const now = Date.now();
  await page.clock.setFixedTime(now);
  let posts = 0;
  await page.route("**/api/contact", async (r) => {
    posts++;
    expect(r.request().postDataJSON().startedAt).toBe(now + 90000000);
    await r.fulfill({ json: { success: true } });
  });
  await draft(page);
  await page.clock.setFixedTime(now + 90000000);
  await page.locator(".submit-button").click();
  await expect(page.locator(".form-status")).toContainText(
    "session was refreshed",
  );
  expect(posts).toBe(0);
  await expect(page.locator("#contact-name")).toHaveValue("Test Person");
  await page.clock.setFixedTime(now + 90004000);
  await page.locator(".submit-button").click();
  await expect(page.locator(".form-status")).toContainText("delivered");
  expect(posts).toBe(1);
});
test("an unconfirmed response never clears the inquiry or reports success", async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      document.documentElement.dataset.policyError = event.effectiveDirective;
    });
  });
  await page.route("**/api/contact", (r) => r.fulfill({ json: {} }));
  await draft(page);
  await page.locator(".submit-button").click();
  await expect(page.locator(".form-status")).toContainText(
    "could not be confirmed",
  );
  await expect(page.locator("#contact-name")).toHaveValue("Test Person");
  expect(
    await page.locator("html").getAttribute("data-policy-error"),
  ).toBeNull();
  await page.locator("#contact-email").fill("");
  await page.locator(".submit-button").click();
  await expect(page.locator("#contact-email")).toBeFocused();
  await expect(page.locator(".form-status")).toContainText(
    "highlighted fields",
  );
});
test("jumping past the hero cancels pending WebGL initialization", async ({
  page,
}) => {
  await page.goto("/#contact");
  await expect(page.locator("#contact")).toBeInViewport();
  // Wait past the normal hero startup delay.
  await page.waitForTimeout(1250);
  await expect(page.locator(".hero canvas")).toHaveCount(0);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(".hero .scene-ready")).toHaveCount(1, {
    timeout: 20000,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero canvas")).toHaveCount(0);
  await expect(page.locator(".hero .universe-fallback")).toHaveCSS(
    "opacity",
    "1",
  );
});
