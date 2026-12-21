import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test.describe("smoke", () => {
  for (const route of routes) {
    test(`${route} renders one h1 with no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(e.message));

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main h1")).toBeVisible();
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });
  }
});

test("fixture dossier shows every section", async ({ page }) => {
  await page.goto("/projects/fixture");
  await expect(page.getByText("CASE-000")).toBeVisible();

  // Sections are tabs on desktop (Step 18); Stack moved into the header.
  await expect(page.getByRole("tab")).toHaveText([
    "Brief",
    "Data",
    "Method",
    "Evaluation",
    "Failure Log",
    "Outcome",
  ]);
  await expect(page.getByRole("definition").getByText("Python")).toBeVisible();

  await page.getByRole("tab", { name: "Failure Log" }).click();
  await expect(
    page.getByRole("heading", { level: 3, name: "Fixture failure entry" }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "Evaluation" }).click();
  await expect(page.getByRole("table", { name: "Key metrics" })).toBeVisible();
});

test("unknown dossier slugs return 404 with site chrome", async ({ page }) => {
  const response = await page.goto("/projects/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
});

test("tag filter updates the list and the URL", async ({ page }) => {
  await page.goto("/projects");
  const ml = page.getByRole("button", { name: "ML", exact: true });

  await ml.click();
  await expect(page).toHaveURL(/\?tag=ML$/);
  await expect(ml).toHaveAttribute("aria-pressed", "true");
  // The page also has the search panel's status, so pick the filter's.
  await expect(
    page.getByRole("status").filter({ hasText: "tagged ML" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Fixture Dossier" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "All" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("a shared ?tag= link opens pre-filtered", async ({ page }) => {
  await page.goto("/projects?tag=Web");
  await expect(
    page.getByRole("button", { name: "Web", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

for (const width of [390, 1280]) {
  test(`featured work is ordered and fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const featured = page.getByRole("region", { name: "Featured Work" });
    await expect(featured.getByRole("heading", { level: 3 })).toHaveText([
      "CareerSyncAI",
      "Order Tracker",
      "House Price Prediction",
    ]);
    const preview = featured.getByRole("link", {
      name: "Public frontend preview",
    });
    await expect(preview).toHaveAttribute(
      "href",
      "https://career-sync-ai-fyp.vercel.app/",
    );
    await preview.click({ trial: true });
    await expect(featured.getByText(/The backend runs locally/)).toBeVisible();
    await expect(
      featured.getByRole("link", { name: "Try Streamlit Demo" }),
    ).toHaveAttribute(
      "href",
      "https://house-price-ai-hvjf3wrypruiadkj5mrfjg.streamlit.app/",
    );
    await expect(
      featured.getByRole("link", { name: "GitHub & Results" }),
    ).toHaveAttribute("href", "https://github.com/khanzArham/house-price-ai");
    const journey = page.getByRole("region", { name: "Journey" });
    expect((await featured.boundingBox())!.y).toBeLessThan(
      (await journey.boundingBox())!.y,
    );
    expect(
      await page.locator("html").evaluate((html) => html.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await featured.getByRole("link", { name: "CareerSyncAI" }).click();
    await expect(page).toHaveURL(/\/projects\/careersyncai$/);
    await expect(
      page.getByRole("heading", { name: "CareerSyncAI" }),
    ).toBeVisible();
    await expect(
      page.getByText(/The backend runs locally/).first(),
    ).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Gemini API integration.*ranked job matches/,
    );
    const steps = page.getByRole("list").filter({
      hasText: "Upload a résumé",
    });
    await expect(steps.getByRole("listitem")).toHaveText([
      /Upload a résumé/,
      /Extract profile details/,
      /Review and edit the profile/,
      /Rank job matches/,
    ]);
    const method = page.getByRole(width < 768 ? "button" : "tab", {
      name: "Method",
    });
    await method.click();
    await expect(
      page.getByText(/Live Gemini API calls remain unverified/),
    ).toBeVisible();
    await expect(
      page.getByText(/^I implemented JWT authentication/),
    ).toBeVisible();

    await page.goto("/projects");
    const careerCard = page.getByRole("article").filter({
      has: page.getByRole("link", { name: "CareerSyncAI" }),
    });
    await expect(
      careerCard.getByText(/résumé upload.*ranked job matches/i),
    ).toBeVisible();

    await page.goto("/projects/order-tracker");
    await expect(
      page.getByRole("heading", { name: "Order Tracker" }),
    ).toBeVisible();
    await expect(
      page.getByText(/prevent duplicate subscriptions/),
    ).toBeVisible();

    await page.goto("/projects/house-price-prediction");
    const evaluation = page.getByRole(width < 768 ? "button" : "tab", {
      name: "Evaluation",
    });
    await evaluation.click();
    const metrics = page.getByRole("table", { name: "Key metrics" });
    for (const value of ["0.878", "17759 USD", "80.3 %"]) {
      await expect(metrics.getByText(value, { exact: true })).toBeVisible();
    }
  });
}

test("the resume downloads from home and About", async ({ page, request }) => {
  for (const route of ["/", "/about"]) {
    await page.goto(route);
    await expect(
      page.getByRole("link", { name: "Download Resume" }),
    ).toHaveAttribute("href", "/resume.pdf");
  }
  const response = await request.get("/resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});
