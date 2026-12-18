import { test, expect } from "@playwright/test";
import {
  approvedMetrics,
  businessFor,
  projects,
  publishedProjects,
  usefulFilters,
  type Project,
} from "../src/data/projects";
import { company } from "../src/data/company";

test("publication requires evidence, permission and approved artwork", () => {
  const first = projects[0];
  const blocked: Project[] = [
    { ...first, status: "draft" },
    { ...first, status: "review" },
    { ...first, permission: false },
    { ...first, verified: false },
    { ...first, sources: [] },
    { ...first, images: [] },
    { ...first, images: first.images.map((i) => ({ ...i, approved: false })) },
    { ...first, kind: "client", client: undefined },
  ];
  expect(publishedProjects(blocked)).toEqual([]);
  const [allowed] = publishedProjects([
    {
      ...first,
      images: [{ ...first.images[0], approved: false }, first.images[1]],
    },
  ]);
  expect(allowed.images).toEqual([first.images[1]]);
  expect(usefulFilters([first])).toEqual([]);
  expect(
    approvedMetrics([
      {
        label: "",
        value: "",
        attribution: "",
        source: first.sources[0],
        period: "",
        approved: true,
      },
    ]),
  ).toEqual([]);
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
});

test("filters show matching work and never produce empty categories", async ({
  page,
}) => {
  await page.goto("/work");
  const links = page.locator(".collection a");
  const controls = page.locator(".project-filters button");
  const labels = ["All projects", ...usefulFilters(projects)];
  await expect(controls).toHaveText(labels);
  for (let i = labels.length - 1; i >= 0; i--) {
    const control = controls.nth(i);
    await control.focus();
    await page.keyboard.press("Enter");
    await expect(control).toHaveAttribute("aria-pressed", "true");
    const matches = projects.filter(
      (p) => !i || p.categories.some((c) => c === labels[i]),
    );
    expect(matches.length).toBeGreaterThan(0);
    await expect(links).toHaveCount(matches.length);
    for (const item of matches)
      await expect(
        page.locator('.collection a[href="/work/' + item.slug + '"]'),
      ).toBeVisible();
  }
  await expect(
    page.locator(".project-grid,.results-block,.leadership"),
  ).toHaveCount(0);
});

test("only published project URLs appear in sitemap and match detail metadata", async ({
  page,
  request,
}) => {
  const content = await (await request.get("/sitemap.xml")).text();
  const paths = Array.from(
    content.matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  ).filter((p) => p.startsWith("/work/"));
  expect(paths.sort()).toEqual(projects.map((p) => "/work/" + p.slug).sort());
  for (const path of ["/work/unpublished", "/work/neto-hrm", "/work/cake-sewa"])
    expect((await request.get(path)).status()).toBe(404);
  for (const p of projects) {
    const path = "/work/" + p.slug;
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      company.url + path,
    );
    await expect(
      page.getByRole("navigation", { name: "Breadcrumb" }).getByText(p.title),
    ).toBeVisible();
    await expect(page.locator(".project-heading a")).toHaveAttribute(
      "href",
      businessFor(p.business).url,
    );
    await expect(page.locator(".work-next section a")).toHaveCount(2);
    await expect(page.locator(".results-block")).toHaveCount(0);
    await page
      .locator(".project-visual img")
      .evaluate((img: HTMLImageElement) => img.decode());
  }
});

test("partnership and project inquiries preselect an editable business interest", async ({
  page,
}) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "Discuss a Partnership" }).click();
  await expect(page.locator("#contact-interest")).toHaveValue("partnership");
  await page.locator("#contact-interest").selectOption("general");
  await expect(page.locator("#contact-interest")).toHaveValue("general");
  for (const [slug, interest] of [
    ["neto-tech", "technology"],
    ["neto-digital", "digital marketing"],
    ["neto-group-app", "app"],
  ]) {
    await page.goto("/work/" + slug);
    await page.getByRole("link", { name: "Discuss a project" }).click();
    await expect(page.locator("#contact-interest")).toHaveValue(interest);
  }
  await page.goto("/contact?interest=unknown");
  await expect(page.locator("#contact-interest")).toHaveValue("");
});

test("corporate pages have distinct descriptions and one consistent organization", async ({
  page,
}) => {
  const titles = new Set<string>(),
    descriptions = new Set<string>();
  for (const path of [
    "/",
    "/about",
    "/work",
    "/products",
    "/ecosystem",
    "/contact",
    "/legal",
    "/privacy",
    ...projects.map((p) => "/work/" + p.slug),
  ]) {
    await page.goto(path + "?visual=static");
    const title = await page.title();
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description).toBeTruthy();
    expect(titles.has(title)).toBe(false);
    expect(descriptions.has(description!)).toBe(false);
    titles.add(title);
    descriptions.add(description!);
    const org = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) =>
        nodes
          .map((el) => JSON.parse(el.textContent!))
          .filter((o) => o["@type"] === "Organization"),
      );
    expect(org).toHaveLength(1);
    expect(org[0]).toMatchObject({ name: company.name, url: company.url });
    expect(org[0]).not.toHaveProperty("sameAs");
    expect(org[0]).not.toHaveProperty("legalName");
    await expect(
      page.locator('meta[property="og:image"]').first(),
    ).toHaveAttribute("content", /^https:\/\/netollc\.com\/opengraph-image/);
  }
});

test("mobile case study reading order and layout work without scripts", async ({
  browser,
}) => {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  await p.goto("/work");
  await expect(p.locator(".project-filters")).toBeHidden();
  await p.getByRole("link", { name: /Neto Tech website/ }).click();
  await expect(p.getByRole("heading", { level: 1 })).toHaveText(
    "Neto Tech website",
  );
  await expect(p.locator(".work-next>.button")).toBeVisible();
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await p.close();
});
