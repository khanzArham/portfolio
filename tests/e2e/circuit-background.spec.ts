import { expect, test } from "@playwright/test";

test("the circuit responds to the pointer without intercepting links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const background = page.locator("[data-circuit-background]");
  const hotspot = background.locator("[data-circuit-hotspot]");
  const pulse = background.locator("[data-circuit-pulse]");
  await expect(background).toHaveCSS("pointer-events", "none");

  await page.mouse.move(30, 160);
  await expect(hotspot).toHaveAttribute("opacity", "1");
  const start = await hotspot.getAttribute("cx");
  await page.mouse.move(95, 160);
  await expect.poll(() => hotspot.getAttribute("cx")).not.toBe(start);

  const initialPosition = await pulse.evaluate((element) =>
    element.parentElement?.getAttribute("transform"),
  );
  await page.mouse.click(30, 160);
  await expect
    .poll(() =>
      pulse.evaluate((element) =>
        element.parentElement?.getAttribute("transform"),
      ),
    )
    .not.toBe(initialPosition);

  await page.getByRole("link", { name: "View Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("reduced motion keeps the circuit static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const background = page.locator("[data-circuit-background]");

  await page.mouse.move(30, 160);
  await page.mouse.click(30, 160);
  await expect(background.locator("[data-circuit-hotspot]")).toHaveAttribute(
    "opacity",
    "0",
  );
  await expect(background.locator("[data-circuit-pulse]")).toHaveAttribute(
    "opacity",
    "0",
  );
  expect(
    await background
      .locator("[data-circuit-pulse]")
      .evaluate((element) => element.parentElement?.hasAttribute("transform")),
  ).toBe(false);
});
