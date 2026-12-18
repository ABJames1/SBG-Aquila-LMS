import { test, expect } from "@playwright/test";
test("participant manages a local activity submission", async ({ page }) => {
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await page.goto("/tracks/cloud");
  await page
    .getByRole("link", { name: /Workshop activity · Introduction/ })
    .click();
  await expect(page).toHaveURL(/activities\/8$/);
  await expect(page.getByText("No submission yet")).toBeVisible();
  for (const width of [1280, 1366, 1440, 1536, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  for (const [action, name] of [
    ["Add submission", "first.txt"],
    ["Edit submission", "second.txt"],
  ]) {
    await button(action).click();
    await page.locator("input[type=file]").setInputFiles({
      name,
      mimeType: "text/plain",
      buffer: Buffer.from("test"),
    });
    await button("Save changes").click();
    await expect(button(name)).toBeVisible();
  }
  await page.getByText("Comments (0)").click();
  await page.getByLabel("Comment", { exact: true }).fill("Please review.");
  await button("Add comment").click();
  await expect(page.getByText("Comments (1)")).toBeVisible();
  await page.getByRole("link", { name: "Dashboard" }).click();
  await page
    .getByRole("link", { name: "EC2 Instance Deployment", exact: true })
    .click();
  await expect(button("second.txt")).toBeVisible();
  await button("Remove submission").click();
  await button("Confirm removal").click();
  await expect(button("Add submission")).toBeVisible();
  await button("Upcoming Deadlines").click();
  await page.getByRole("link", { name: /EC2 Instance Deployment/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/tracks/cloud/activities/7");
  await expect(page.getByText("Submitted for grading")).toBeVisible();
  if (process.env.CAPTURE) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: "/tmp/act.png", fullPage: true });
  }
});

test("workshop progress distinguishes revision requests from graded work", async ({
  page,
}) => {
  await page.goto("/tracks/web/activities/2");
  const progress = page.getByRole("region", { name: "Workshop progress" });
  await expect(progress.getByText("Needs revision")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Edit submission" }),
  ).toBeVisible();
  await page.goto("/tracks/cloud/activities/6");
  await expect(progress.getByText("95%")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Mentor feedback" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Edit submission|Remove submission/ }),
  ).toHaveCount(0);
});
