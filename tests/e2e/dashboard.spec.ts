import { test, expect } from "@playwright/test";
test("participant dashboard", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await expect(page.getByText("7 of 10 modules completed")).toBeVisible();
  for (const width of [1280, 1366, 1440, 1536, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    if (process.env.SCREENSHOT && width === 1440)
      await page.screenshot({ path: process.env.SCREENSHOT, fullPage: true });
  }
  await button("Dismiss announcement").click();
  await expect(button("Dismiss announcement")).toHaveCount(0);
  await expect(page.locator("aside")).toHaveCount(0);
  await expect(button("Web Development")).toHaveCount(0);
  await page.getByRole("link", { name: "My Tracks" }).click();
  await page.getByRole("link", { name: "Web Development" }).click();
  await expect(page.getByText(/2 of 5 modules completed/)).toBeVisible();
  await button("Upcoming Deadlines").click();
  await expect(
    page.getByRole("dialog").getByText("Interactive form"),
  ).toBeVisible();
  await button("Close").click();
  await page.getByRole("link", { name: "Dashboard" }).click();
  await button("Completed").click();
  await expect(page.getByText("Track completed")).toBeVisible();
  await button("In Progress").click();
  await page.getByRole("textbox").fill("EC2");
  await button("Introduction to Amazon EC2").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await button("Learning Roadmap").click();
  await expect(page.getByRole("dialog").getByRole("listitem")).toHaveCount(10);
  await button("Close").click();
  await page
    .getByRole("link", { name: "S3 Static Website", exact: true })
    .click();
  await expect(page.getByText(/Clear deployment/)).toBeVisible();
  await page.keyboard.press("Escape");
  await button("Profile menu").click();
  await page.getByRole("menuitem", { name: "Settings" }).click();
  await button("Show workshop announcement").click();
  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(button("Dismiss announcement")).toBeVisible();
  expect(errors).toEqual([]);
});
