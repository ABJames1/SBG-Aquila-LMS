import { expect, test } from "@playwright/test";
test("browse, preview, retry and enroll in multiple tracks", async ({
  page,
}) => {
  await page.goto("/dashboard");
  const link = (name: string) => page.getByRole("link", { name, exact: true });
  const dialog = page.getByRole("dialog");
  await expect(link("Browse Tracks")).toBeVisible();
  await page.getByRole("button", { name: "Upcoming Deadlines" }).click();
  await expect(dialog).toContainText("Enroll in a track");
  await page.keyboard.press("Escape");
  await link("My Tracks").click();
  await expect(page.getByText(/haven’t enrolled/)).toBeVisible();
  await link("Browse Tracks").click();
  await expect(page.getByRole("searchbox")).toBeVisible();
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/discover.png" });
  const input = page.getByRole("searchbox");
  await input.fill("bogus");
  await page.getByText("Clear search").click();
  await input.fill("cc-001");
  await expect(link("Web Development")).toHaveCount(0);
  await link("Cloud Computing").click();
  await expect(dialog).toHaveCount(0);
  for (const name of ["Mika Reyes", "Luis Cruz", "Sam Flores"])
    await expect(page.getByText(name)).toBeVisible();
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/overview.png" });
  await page.getByRole("button", { name: "Enroll" }).click();
  await dialog.getByText("Cancel").click();
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Enroll" }).click();
  const submit = async (key: string) => {
    await dialog.getByLabel("Enrollment key", { exact: true }).fill(key);
    await dialog.getByRole("button", { name: "Enroll" }).click();
  };
  await submit("CC-001");
  await expect(dialog.getByRole("alert")).toBeVisible();
  await submit("CLOUD-2026");
  await expect(page).toHaveURL(/\/tracks$/);
  await expect(link("Cloud Computing")).toContainText("0%");
  await expect(link("Web Development")).toHaveCount(0);
  await page.reload();
  await link("Cloud Computing").click();
  await expect(page.getByText(/0 of 10 modules completed/)).toBeVisible();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Tracks", exact: true })
    .click();
  await link("Cloud Computing").click();
  await expect(link("Go to Track")).toBeVisible();
  await expect(page.getByRole("button", { name: "Enroll" })).toHaveCount(0);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Tracks", exact: true })
    .click();
  await input.fill("web development");
  await link("Web Development").click();
  await page.getByRole("button", { name: "Enroll" }).click();
  await submit("WEB-2026");
  await expect(page).toHaveURL(/\/tracks$/);
  await expect(link("Cloud Computing")).toHaveCount(1);
  await expect(link("Web Development")).toHaveCount(1);
});
test("direct links require the right enrollment", async ({ page }) => {
  for (const suffix of ["", "/modules/1", "/activities/2"]) {
    await page.goto("/tracks/ai" + suffix);
    await expect(page).toHaveURL(/discover\/ai$/);
    await expect(page.getByRole("button", { name: "Enroll" })).toBeVisible();
  }
});
