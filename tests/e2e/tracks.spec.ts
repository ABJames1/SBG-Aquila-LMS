import { test, expect } from "@playwright/test";
test("find, open and explore a specialized track", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/tracks");
  const link = (name: string) => page.getByRole("link", { name, exact: true });
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  async function desktop(name: string) {
    for (const width of [1280, 1366, 1440, 1536, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (width === 1440 && process.env.CAPTURE)
        await page.screenshot({ path: "/tmp/" + name + ".png" });
    }
  }
  await desktop("catalog");
  await page.getByLabel("Track status").selectOption("Completed");
  await expect(link("Cloud Computing")).toHaveCount(0);
  await expect(link("AI & Machine Learning")).toBeVisible();
  await page.getByRole("searchbox").fill("cloud");
  await button("Clear filters").click();
  await button("List view").click();
  await page.getByLabel("Sort tracks").selectOption("progress");
  await expect(link("Cloud Computing")).toBeVisible();
  await link("Cloud Computing").click();
  await expect(page).toHaveURL(/tracks\/cloud$/);
  await desktop("course");
  await button("Collapse all").click();
  await expect(link("Track syllabus TXT")).toHaveCount(0);
  await button("Expand all").click();
  const file = page.waitForEvent("download");
  await link("Track syllabus TXT").click();
  expect((await file).suggestedFilename()).toBe("cloud-outline.txt");
  await page.getByRole("tab", { name: "Participants" }).click();
  await expect(page.getByText("Mika Reyes")).toBeVisible();
  await page.getByRole("tab", { name: "Grades" }).click();
  await page
    .getByRole("link", { name: "S3 Static Website", exact: true })
    .click();
  await expect(page.getByText(/Clear deployment/)).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("navigation").getByText("Dashboard").click();
  await link("Continue Learning").click();
  await expect(page.locator("#module-8")).toBeInViewport();
  await page.goto("/tracks/ai");
  await expect(page.getByText(/3 of 3 modules/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("roadmap stays inside the selected track", async ({ page }) => {
  await page.goto("/tracks/cloud");
  const tab = page.getByRole("tab", { name: "Roadmap" });
  await tab.click();
  await expect(page.getByRole("listitem")).toHaveCount(10);
  await expect(
    page.getByRole("button", { name: /Introduction to Amazon EC2/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/Receive mentor approval/)).toBeVisible();
  for (const width of [1280, 1366, 1440, 1536, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (process.env.CAPTURE && width === 1440)
      await page.screenshot({ path: "/tmp/roadmap.png", fullPage: true });
  }
  await page.getByRole("button", { name: /Virtual private clouds/ }).click();
  await expect(page.getByText("Under Review")).toBeVisible();
  await page.getByRole("link", { name: "View module" }).click();
  await expect(page.getByRole("tab", { name: "Modules" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("#module-7")).toHaveAttribute("data-state", "open");
  await tab.click();
  await page.getByRole("link", { name: "Open activity" }).click();
  await expect(page).toHaveURL(/cloud\/activities\/8$/);
  await page.goBack();
  await expect(tab).toHaveAttribute("aria-selected", "true");
  await page.goto("/tracks/ai?tab=roadmap");
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await expect(
    page.getByText("All required milestones completed."),
  ).toBeVisible();
});
