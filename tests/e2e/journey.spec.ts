import { expect, test } from "@playwright/test";

test("career and education milestones are visible without opening a panel", async ({
  page,
}) => {
  await page.goto("/");
  const journey = page.getByRole("region", { name: "Journey" });
  await expect(journey.getByRole("listitem")).toHaveCount(2);
  await expect(
    journey.getByText("Developers Hub", { exact: true }),
  ).toBeVisible();
  await expect(
    journey.getByText("University of Lahore", { exact: true }),
  ).toBeVisible();

  const timeline = journey.getByRole("link", { name: "Full timeline" });
  await timeline.focus();
  await expect(timeline).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/experience$/);
  await expect(
    page.getByRole("heading", { name: "Work Experience" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
});
