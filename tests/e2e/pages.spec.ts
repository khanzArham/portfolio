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

test("category filters update the list and support overlapping projects", async ({
  page,
}) => {
  await page.goto("/projects");
  const ai = page.getByRole("button", { name: "AI & Data", exact: true });

  await ai.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\?category=ai-data$/);
  await expect(ai).toHaveAttribute("aria-pressed", "true");
  // The page also has the search panel's status, so pick the filter's.
  await expect(
    page.getByRole("status").filter({ hasText: "in AI & Data" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "House Price Prediction" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "CareerSyncAI", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Backend" }).click();
  await expect(page).toHaveURL(/\?category=backend$/);
  await expect(
    page.getByRole("link", { name: "CareerSyncAI", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Order Tracker", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "House Price Prediction", exact: true }),
  ).toHaveCount(0);

  await page.getByRole("button", { name: "All" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("a shared ?tag= link opens pre-filtered", async ({ page }) => {
  await page.goto("/projects?tag=Web");
  await expect(
    page.getByRole("button", { name: "Web", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

for (const [width, height] of [
  [375, 800],
  [1280, 900],
] as const) {
  for (const theme of ["dark", "light"] as const) {
    test(`recruiter proof at ${width}px in ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(
        (theme) => localStorage.setItem("theme", theme),
        theme,
      );
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(
        new RegExp(`\\b${theme}\\b`),
      );
      const hero = page.getByRole("region", { name: "Arham Zahid Khan" });
      await expect(page).toHaveTitle(
        "Arham Zahid Khan · Junior Software Developer",
      );
      await expect(
        hero.getByText(
          "I build web interfaces, backend APIs, and AI workflows.",
        ),
      ).toBeVisible();
      await expect(
        hero.getByRole("link", { name: "View Projects" }),
      ).toHaveAttribute("href", "/projects");
      for (const [label, url] of [
        ["GitHub", "https://github.com/khanzArham"],
        ["LinkedIn", "https://www.linkedin.com/in/arhamzahidkhan/"],
      ]) {
        const link = hero.getByRole("link", { name: label });
        await expect(link).toHaveAttribute("href", url);
        const box = await link.boundingBox();
        expect(box!.y + box!.height).toBeLessThanOrEqual(height);
      }
      await expect(
        hero
          .getByRole("list", { name: "Core technology stack" })
          .getByRole("listitem"),
      ).toHaveText([
        "Python",
        "FastAPI",
        "React",
        "Next.js",
        "TypeScript",
        "SQL",
      ]);
      const featured = page.getByRole("region", { name: "Featured Work" });
      const headings = featured.getByRole("heading", { level: 3 });
      await expect(headings).toHaveCount(3);
      for (const [index, title] of [
        "CareerSyncAI",
        "Order Tracker",
        "House Price Prediction",
      ].entries()) {
        await expect(headings.nth(index)).toHaveAccessibleName(title);
      }
      const preview = featured.getByRole("link", {
        name: "Frontend Preview — backend runs locally",
      });
      await expect(preview).toHaveAttribute(
        "href",
        "https://career-sync-ai-fyp.vercel.app/",
      );
      await preview.click({ trial: true });
      await expect(
        featured.getByText(/The backend and candidate workflow run locally/),
      ).toBeVisible();
      const source = featured.getByRole("link", { name: "Source Code" });
      await expect(source).toHaveAttribute(
        "href",
        "https://github.com/khanzArham/house-price-ai",
      );
      await source.click({ trial: true });
      for (const title of [
        "CareerSyncAI",
        "Order Tracker",
        "House Price Prediction",
      ]) {
        const caseLink = featured.getByRole("link", {
          name: title,
          exact: true,
        });
        await expect(caseLink).toHaveCount(1);
        await caseLink.click({ trial: true });
      }
      const journey = hero.getByRole("region", { name: "Journey" });
      const journeyBox = (await journey.boundingBox())!;
      const headingBox = (await hero
        .getByRole("heading", { level: 1 })
        .boundingBox())!;
      const featuredBox = (await featured.boundingBox())!;
      expect(journeyBox.y + journeyBox.height).toBeLessThan(featuredBox.y);
      if (width >= 1024) {
        expect(journeyBox.x).toBeGreaterThan(headingBox.x + headingBox.width);
        expect(journeyBox.y).toBeLessThan(headingBox.y + headingBox.height);
        expect(journeyBox.y + journeyBox.height).toBeGreaterThan(headingBox.y);
        const rowOffsets = await featured
          .locator(".home-project")
          .evaluateAll((items) =>
            items.map((item) => (item as HTMLElement).offsetTop),
          );
        expect(new Set(rowOffsets).size).toBe(1);
      }
      expect(
        await page.locator("html").evaluate((html) => html.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await featured.getByRole("link", { name: "CareerSyncAI" }).click();
      await expect(page).toHaveURL(/\/projects\/careersyncai$/);
      await expect(
        page.getByRole("heading", { name: "CareerSyncAI" }),
      ).toBeVisible();
      await expect(
        page
          .getByText(/The backend and candidate workflow run locally/)
          .first(),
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
      const technicalEvidence = page.getByRole(width < 768 ? "button" : "tab", {
        name: "Technical Evidence",
      });
      if (width < 768) {
        await technicalEvidence.focus();
        await page.keyboard.press("Enter");
      } else {
        await method.focus();
        await page.keyboard.press("ArrowRight");
        await expect(technicalEvidence).toBeFocused();
      }
      await expect(
        page.getByText(/^I implemented FastAPI JWT authentication/),
      ).toBeVisible();
      await expect(page.getByText("Local candidate workflow")).toBeVisible();
      await expect(
        page.getByText(/Live Gemini API execution remains unverified/),
      ).toBeVisible();
      await expect(
        page.getByRole("img", {
          name: "Four seeded roles ordered by match score in the local CareerSyncAI demo",
        }),
      ).toBeVisible();

      await page.goto("/projects/developer-portfolio");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        /Developer Portfolio/,
      );
      await expect(
        page.getByRole("link", { name: "Source Code", exact: true }),
      ).toHaveAttribute("href", "https://github.com/khanzArham/portfolio");
      await expect(
        page.getByRole("link", { name: "Live Demo" }),
      ).toHaveAttribute("href", "https://portfolio-khanzarham.vercel.app/");
      await expect(
        page.getByRole("link", { name: "Engineering Evidence" }),
      ).toHaveAttribute(
        "href",
        "https://github.com/khanzArham/portfolio/pull/9",
      );
      await expect(
        page.getByRole("img", { name: /Portfolio homepage/ }),
      ).toBeVisible();
      expect(
        await page.locator("html").evaluate((html) => html.scrollWidth),
      ).toBeLessThanOrEqual(width);

      await page.goto("/projects");
      const careerCard = page.getByRole("article").filter({
        has: page.getByRole("link", { name: "CareerSyncAI" }),
      });
      await expect(
        careerCard.getByText(/résumé upload.*ranked job matches/i),
      ).toBeVisible();

      await page
        .getByRole("article")
        .filter({
          has: page.getByRole("link", { name: "Order Tracker", exact: true }),
        })
        .getByRole("link", { name: "Order Tracker", exact: true })
        .click();
      await expect(
        page.getByRole("heading", { name: "Order Tracker" }),
      ).toBeVisible();
      await expect(
        page.getByText(/Duplicate Firestore subscriptions drove up reads/),
      ).toBeVisible();
      const before = page.getByRole("radio", { name: "Before" });
      await expect(before).toBeChecked();
      await before.focus();
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("radio", { name: "After" })).toBeChecked();
      await expect(page.getByText("Hook cleanup unsubscribes")).toBeVisible();
      await expect(page.getByRole("link", { name: "Live Demo" })).toHaveCount(
        0,
      );

      await page.goto("/projects/house-price-prediction");
      await expect(
        page.getByRole("link", { name: "Source Code", exact: true }),
      ).toHaveAttribute("href", "https://github.com/khanzArham/house-price-ai");
      await expect(
        page.getByText(/R² 0.878 and MAE \$17,759/).first(),
      ).toBeVisible();
      const evaluation = page.getByRole(width < 768 ? "button" : "tab", {
        name: "Results",
      });
      await evaluation.focus();
      await page.keyboard.press("Enter");
      const metrics = page.getByRole("table", { name: "Key metrics" });
      for (const value of ["0.878", "17759 USD", "80.3 %"]) {
        await expect(metrics.getByText(value, { exact: true })).toBeVisible();
      }
      if (width < 768) {
        await page.getByRole("button", { name: "Limitations" }).focus();
        await page.keyboard.press("Enter");
      } else {
        await page.keyboard.press("ArrowRight");
        await expect(
          page.getByRole("tab", { name: "Limitations" }),
        ).toHaveAttribute("aria-selected", "true");
      }
      await expect(
        page.getByText(/overestimated prices by 23.3%/),
      ).toBeVisible();
      expect(
        await page.locator("html").evaluate((html) => html.scrollWidth),
      ).toBeLessThanOrEqual(width);
    });
  }
}

test("first visit uses dark and saved light survives reload", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  const toggle = page.getByRole("button", {
    name: "Theme: Dark. Switch to Light.",
  });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
});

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
