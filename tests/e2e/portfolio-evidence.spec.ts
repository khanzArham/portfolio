import { expect, test } from "@playwright/test";

test("the portfolio case study is discoverable through filters, skills and search", async ({
  page,
}) => {
  await page.goto("/projects");
  const title = "Developer Portfolio — Recruiter-First Web Application";
  for (const category of ["Web", "Backend"]) {
    const filter = page.getByRole("button", { name: category, exact: true });
    await filter.focus();
    await page.keyboard.press("Enter");
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("link", { name: title })).toBeVisible();
  }

  await page.goto("/skills");
  const evidence = page.getByRole("region", { name: "Evidence" });
  for (const skill of ["Next.js", "TypeScript", "Claude Code"]) {
    const button = page.getByRole("button", { name: skill, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(evidence.getByRole("status")).toContainText(title);
    await expect(evidence.getByRole("link", { name: title })).toHaveAttribute(
      "href",
      "/projects/developer-portfolio",
    );
  }

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  const search = dialog.getByRole("combobox");
  await expect(search).toBeFocused();
  await search.fill("Recruiter-First Web Application");
  await expect(
    dialog.getByRole("option", { name: new RegExp(title) }),
  ).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/developer-portfolio$/);
});
