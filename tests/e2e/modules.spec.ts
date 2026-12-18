import { expect, test } from "@playwright/test";
test("read, navigate and download module resources", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tracks/cloud");
  await page.getByRole("link", { name: /Read lesson · Introduction/ }).click();
  await expect(
    page.getByRole("heading", { name: "Introduction to Amazon EC2" }),
  ).toBeVisible();
  for (const width of [1280, 1366, 1440, 1536, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (process.env.CAPTURE && width === 1440)
      await page.screenshot({ path: "/tmp/viewer.png" });
  }
  await expect(
    page.getByRole("button", { name: "Mark as completed" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Copy" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "describe-instances",
  );
  for (const name of [/Planning worksheet/, /Workshop slides/]) {
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name }).click();
    expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
  }
  await page.locator("video").evaluate(async (v) => {
    await (v as HTMLVideoElement).play();
  });
  await page.getByRole("link", { name: "Next module" }).click();
  await expect(page).toHaveURL(/modules\/9$/);
  await page.getByRole("link", { name: "Previous module" }).click();
  await page.getByRole("link", { name: "Open activity" }).click();
  await expect(page).toHaveURL(/activities\/8$/);
});
test("manual progress follows the participant between pages", async ({
  page,
}) => {
  await page.goto("/tracks/web/modules/4");
  await page.getByRole("button", { name: "Mark as completed" }).click();
  await expect(page.getByText("3 of 5 modules completed")).toBeVisible();
  await page
    .getByRole("link", { name: "Web Development", exact: true })
    .click();
  await expect(page.getByText(/3 of 5 modules completed/)).toBeVisible();
  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(page.getByText("3 of 5 modules completed")).toBeVisible();
  expect((await page.goto("/tracks/web/modules/99"))?.status()).toBe(404);
});

test("read the billing worksheet inline or download it", async ({ page }) => {
  await page.goto("/tracks/cloud/modules/4");
  await expect(
    page.getByTitle("Count hours and retained storage"),
  ).toHaveAttribute("src", "/lessons/billing.pdf");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /Cost exercise/ }).click();
  expect((await download).suggestedFilename()).toBe("billing.pdf");
});
