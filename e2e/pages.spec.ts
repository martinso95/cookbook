import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
}

test("home page shows the name", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Cookbook");
  await expect(page.getByRole("heading", { name: "Cookbook" })).toBeVisible();
  await expectAccessible(page);
});

test("unknown address shows a message and a way back", async ({ page }) => {
  const response = await page.goto("/no-such-page");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await expectAccessible(page);

  await page.getByRole("link", { name: "Go to Cookbook" }).click();
  await expect(page).toHaveURL("/");
});
