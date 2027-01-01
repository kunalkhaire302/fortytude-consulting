import { test as base, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
const test = base.extend<{ checkErrors: void }>({
  checkErrors: [
    async ({ page }, use) => {
      const messages: string[] = [];
      page.on("pageerror", (e) => messages.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") messages.push(m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400) messages.push(r.status() + " " + r.url());
      });
      await use();
      expect(messages).toEqual([]);
    },
    { auto: true },
  ],
});
const routes = [
  "/",
  "/capabilities/",
  "/agent-harnesses/",
  "/approach/",
  "/contact/",
];
test("desktop navigation, history and hero controls", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Next layer").click();
  await expect(page.getByText("Proposes a next step")).toBeVisible();
  await page.getByLabel("Previous layer").click();
  await page.getByRole("button", { name: "Memory", exact: true }).click();
  await expect(page.getByText("Keeps task context")).toBeVisible();
  await page.getByText("Explore agent harnesses").click();
  await expect(page).toHaveURL(/agent-harnesses\/$/);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Intelligence",
  );
  await page.goForward();
  for (const route of routes.slice(1)) {
    await page
      .locator('header nav a[href="' + route + '"]')
      .first()
      .click();
    await expect(page.locator("header [aria-current]")).toHaveAttribute(
      "href",
      route,
    );
  }
  await page.locator("header .brand").click();
  await expect(page.getByText("Scroll to explore")).toBeVisible();
});
test("mobile keyboard menu and skip navigation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const menu = page.locator(".toggle");
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("#menu a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  for (const route of routes.slice(1)) {
    await menu.click();
    await page
      .locator('#menu a[href="' + route + '"]')
      .first()
      .click();
    await expect(page.locator("header [aria-current]")).toHaveAttribute(
      "href",
      route,
    );
    await expect(page.locator("#menu")).toBeHidden();
  }
});
test.describe("native menu", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  test("can navigate before client JavaScript runs", async ({ page }) => {
    await page.goto("/");
    await page.locator(".toggle").click();
    await page.locator("#menu").getByText("Capabilities").click();
    await expect(page).toHaveURL(/capabilities\/$/);
  });
});
test("guided sequence, manual selection and technical disclosure", async ({
  page,
}) => {
  await page.goto("/#simulation");
  await page.getByText("Play simulation").click();
  await expect(page.getByText("Identify the missing fact")).toBeVisible({
    timeout: 10000,
  });
  await page.getByText("Pause", { exact: true }).click();
  await page.getByLabel("Next step").click();
  await page.getByText("Technical details").click();
  await expect(page.getByText(/scoped API/)).toBeVisible();
  await page.getByLabel("Previous step").click();
  await page.getByRole("button", { name: /07 Review/ }).click();
  await page.getByText("Replay").click();
  await page.getByLabel("Reset simulation").click();
  await expect(page.getByLabel("Previous step")).toBeDisabled();
});
test("architecture and timeline", async ({ page }) => {
  await page.goto("/agent-harnesses/");
  for (const button of await page.locator(".layers button").all()) {
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  await page.getByText("Explore the technical architecture").click();
  await expect(page.getByText(/Bound retries/)).toBeVisible();
  await page.getByText("See the engineering approach").click();
  await page.getByRole("link", { name: "Validate", exact: true }).click();
  await expect(page.locator("#phase-3")).toBeInViewport();
});
test("select service and preview inquiry with recovery", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: /Backend systems/ }).click();
  await page
    .getByText("Explore this capability", { exact: true })
    .filter({ visible: true })
    .click();
  await expect(
    page.getByRole("button", { name: /Backend systems/ }),
  ).toHaveAttribute("aria-expanded", "true");
  await page
    .getByText("Discuss this service")
    .filter({ visible: true })
    .click();
  await expect(page.locator("select")).toHaveValue("Backend systems and APIs");
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("form").getByRole("alert")).toHaveCount(3);
  await page.locator("#name").fill("Demo");
  await page.locator("#email").fill("invalid");
  await page.locator("#description").fill("Create a stock reservation API");
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("#email")).toBeFocused();
  await page.locator("#email").fill("demo@example.org");
  await page.getByText("Preview inquiry").click();
  await expect(page.getByText("Demo complete")).toBeVisible();
  await page.getByText("Edit inquiry").click();
  await expect(page.locator("#name")).toHaveValue("Demo");
});
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test("responsive layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("h1")).toHaveCount(1);
      const issues = await page.evaluate(() => {
        const errors: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth)
          errors.push("page overflow");
        for (const el of document.querySelectorAll(
          "h1,h2,h3,p,a,button,input,textarea,select,summary,figcaption",
        )) {
          const r = el.getBoundingClientRect();
          if (
            !r.width ||
            el.closest("[inert]") ||
            getComputedStyle(el).visibility === "hidden"
          )
            continue;
          if (
            r.left < -1 ||
            r.right > innerWidth + 1 ||
            (!(el instanceof HTMLInputElement) &&
              el.scrollWidth > el.clientWidth + 2 &&
              el.clientWidth)
          )
            errors.push(el.outerHTML.slice(0, 95));
        }
        return errors;
      });
      expect(issues, route).toEqual([]);
    }
  });
}
for (const route of routes)
  test("axe " + route, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  });
