import { expect, test } from "@playwright/test";

test("workspace preview navigation and theme", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Explore leads" }).click();
  await expect(page.getByRole("heading", { name: "Leads", exact: true })).toBeVisible();
  await page.getByRole("textbox", { name: "Search leads" }).fill("Example");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByText("Live search will be available", { exact: false })).toBeVisible();
});

test("lead draft preview validates without saving", async ({ page }) => {
  await page.goto("/leads");
  await page.getByRole("button", { name: "Add New Lead" }).click();
  const dialog = page.getByRole("dialog", { name: "Add new lead" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Validate draft" }).click();
  await expect(dialog.getByText("Name is required")).toBeVisible();
  await dialog.getByRole("textbox", { name: "Name" }).fill("Example lead");
  await dialog.getByRole("button", { name: "Validate draft" }).click();
  await expect(dialog.getByRole("status")).toContainText("No lead was saved");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).not.toBeVisible();
});
