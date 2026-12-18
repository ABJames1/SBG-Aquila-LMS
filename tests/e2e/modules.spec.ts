import { expect, test } from "./member";
test("open AWS resources without changing Aquila progress", async ({
  page,
  context,
}) => {
  await context.route("https://skillbuilder.aws/**", (route) =>
    route.fulfill({ body: "Course" }),
  );
  await page.goto("/tracks/cloud");
  await page
    .getByRole("button", { name: /Introduction to Amazon EC2/ })
    .click();
  const popup = page.waitForEvent("popup");
  await page
    .getByRole("link", { name: /AWS Cloud Practitioner Essentials/ })
    .click();
  const course = await popup;
  await expect(course).toHaveURL(
    /^https:\/\/skillbuilder.aws\/learn\/.*aws-cloud-practitioner-essentials/,
  );
  await course.close();
  await page
    .getByRole("link", { name: /Module details · Introduction/ })
    .click();
  await expect(
    page.getByRole("link", { name: "Open on AWS Documentation" }),
  ).toHaveAttribute(
    "href",
    "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html",
  );
  await expect(page.getByText("0 of 10 modules completed")).toBeVisible();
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
  await expect(page.getByText("1 of 5 modules completed")).toBeVisible();
  await page
    .getByRole("link", { name: "Web Development", exact: true })
    .click();
  await expect(page.getByText(/1 of 5 modules completed/)).toBeVisible();
  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(page.getByText("1 of 5 modules completed")).toBeVisible();
  expect((await page.goto("/tracks/web/modules/99"))?.status()).toBe(404);
});
