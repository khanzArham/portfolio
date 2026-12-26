import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 900 } });

test("homepage motion settles and cards respond to a pointer", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const title = page.getByRole("heading", { level: 1 });
  const journey = page.getByRole("region", { name: "Journey" });
  await expect(title).toHaveCSS("animation-name", "home-enter");
  await expect(journey).toHaveCSS("animation-name", "home-enter");
  await expect(journey).toHaveCSS("transform", "none");

  const row = page.locator(".home-project").first();
  const card = row.getByRole("article");
  await expect(row).toHaveCSS("animation-name", "home-enter");
  await page.evaluate(() => window.scrollTo({ top: 430, behavior: "instant" }));
  await expect(row).toHaveCSS("opacity", "1");
  await card.getByRole("link", { name: "CareerSyncAI" }).hover();
  await expect(card).toHaveCSS("translate", "0px -3px");
  await card.getByRole("link", { name: "CareerSyncAI" }).focus();
  await expect(row).toHaveCSS("animation-name", "none");
});

test("reduced motion keeps the homepage still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const title = page.getByRole("heading", { level: 1 });
  const journey = page.getByRole("region", { name: "Journey" });
  const row = page.locator(".home-project").first();
  await expect(title).toHaveCSS("animation-name", "none");
  await expect(journey).toHaveCSS("animation-name", "none");
  await expect(row).toHaveCSS("animation-name", "none");
  const card = row.getByRole("article");
  await card.getByRole("link", { name: "CareerSyncAI" }).hover();
  await expect(card).toHaveCSS("translate", "none");
});
