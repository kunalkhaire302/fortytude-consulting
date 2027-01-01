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
const routes = ["/", "/capabilities/", "/agent-harnesses/", "/approach/", "/contact/"];
import { services, stages } from "../../src/content";

test("desktop routes, history, shift to a compact header and hero annotations", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator(".bar");
  const before = (await bar.boundingBox())!.height;
  for (const stop of await page.locator(".stop button").all()) {
    await stop.click();
    await expect(stop).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".note:visible")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator(".note:visible")).toHaveCount(0);
  }
  await page.evaluate(() => scrollTo(0, 700));
  await expect.poll(async () => (await bar.boundingBox())!.height).toBeLessThan(before);
  await page.getByText("Explore agent harnesses").click();
  await expect(page).toHaveURL(/agent-harnesses\/$/);
  await page.goBack();
  await expect(page.locator("h1")).toContainText("Intelligence");
  await page.goForward();
  for (const route of routes.slice(1)) {
    await page.locator('header a[href="' + route + '"]').click();
    await expect(page.locator("header [aria-current]")).toHaveAttribute("href", route);
  }
  await page.locator("header .brand").click();
  await expect(page.locator(".crossing")).toBeVisible();
});
test("all consultation actions have a valid destination", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    if (route === "/capabilities/") await expect(page.locator(".serviceView")).toBeVisible();
    for (const link of await page.locator("a.cta").all()) {
      await expect(link).toHaveAttribute("href", /^\/contact\//);
    }
  }
  await page.goto("/");
  await page.locator(".heroCopy .cta").click();
  await expect(page.locator("#category")).toBeVisible();
  await page.goBack();
  await page.locator("footer .cta").click();
  await expect(page.locator("#category")).toBeVisible();
});
test("mobile keyboard menu, skip and escape", async ({ page }) => {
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
    await page.locator('#menu a[href="' + route + '"]').click();
    await expect(page.locator("header [aria-current]")).toHaveAttribute("href", route);
    await expect(page.locator("#menu")).toBeHidden();
  }
});
test.describe("native menu", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  test("works before JavaScript", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".stop button").first()).toBeDisabled();
    await page.locator(".toggle").click();
    await page.locator("#menu").getByText("Capabilities").click();
    await expect(page).toHaveURL(/capabilities\/$/);
  });
});
test("play, progress, pause, technical details, review, replay and reset", async ({ page }) => {
  await page.goto("/#simulation");
  const play = page.locator(".play");
  await play.click();
  await expect(page.getByRole("heading", { name: "Identify the missing fact" })).toBeVisible({
    timeout: 10000,
  });
  await play.click();
  await expect(play).toHaveText("Play");
  await page.getByLabel("Next step").click();
  await page.getByText("Technical details").click();
  await expect(page.getByText(/scoped API/)).toBeVisible();
  await page.getByLabel("Previous step").click();
  await page.locator(".track label").last().click();
  await expect(page.locator(".record")).toContainText("Human approval required");
  await expect(page.locator(".record")).toContainText("Your parcel is delayed");
  await expect(play).toHaveText("Replay");
  await play.click();
  await page.getByLabel("Reset simulation").click();
  await expect(page.getByLabel("Previous step")).toBeDisabled();
  await page.getByText("Read the complete example").click();
  await expect(page.locator(".studio li")).toHaveCount(stages.length);
});
for (const width of [320, 390, 1440])
  test("stable controls and quick selections at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.locator(".workspace").scrollIntoViewIfNeeded();
    const ctrl = page.locator(".controls");
    const y = (await ctrl.boundingBox())!.y;
    for (const index of [1, 6, 4, 5, 0, 3, 2, 6]) {
      await page.locator(".track label").nth(index).click();
      await expect(page.locator(".track input").nth(index)).toBeChecked();
      expect(Math.abs((await ctrl.boundingBox())!.y - y)).toBeLessThan(2);
    }
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator(".track input").nth(5)).toBeChecked();
    await expect(page.locator(".record")).toContainText("Draft only");
  });
test("select every architecture node and case, including keyboard navigation", async ({ page }) => {
  await page.goto("/agent-harnesses/#architecture");
  await expect(page.locator(".architecture")).toBeInViewport();
  for (const label of await page.locator(".network label").all()) {
    await label.click();
    await expect(label.locator("input")).toBeChecked();
    await expect(page.locator(".inspect h2")).toHaveText(await label.innerText());
  }
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".inspect h2")).toHaveText("Human review");
  await page.getByText("Technical notes").click();
  await expect(page.getByText(/Bind approval/)).toBeVisible();
  await page.locator(".plain summary").click();
  for (const label of await page.locator(".caseList label").all()) {
    await label.click();
    await expect(label.locator("input")).toBeChecked();
  }
  await page.getByText("Run the support example").click();
  await expect(page.locator("#simulation")).toBeInViewport();
});
test("phases have bookmarkable URLs and a changing plan", async ({ page }) => {
  await page.goto("/approach/#phase-3");
  await expect(page.locator(".phaseText h2")).toHaveText("Validate");
  for (const a of await page.locator(".phaseNav a").all()) {
    await a.click();
    await expect(a).toHaveAttribute("aria-current", "step");
  }
  await expect(page.locator(".planStatus")).toContainText("10:45");
  await page.goBack();
  await expect(page.locator(".phaseText h2")).toHaveText("Validate");
});
test("all six deep links, contact prefilling and rail history", async ({ page }) => {
  for (const { title } of services) {
    await page.goto("/capabilities/?service=" + encodeURIComponent(title));
    await expect(page.locator(".serviceView h2")).toHaveText(title);
    await page.getByText("Discuss this service").click();
    await expect(page.locator("#category")).toHaveValue(title);
  }
  await page.goto("/capabilities/");
  await page.locator(".index a").nth(2).click();
  await expect(page.locator(".serviceView h2")).toHaveText("AI integrations");
  await page.goBack();
  await expect(page.locator(".serviceView h2")).toHaveText(services[0].title);
  await page.goForward();
  await expect(page.locator(".serviceView h2")).toHaveText("AI integrations");
});
test("phone flow through optional fields, recovery, preview and copy", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".serviceLinks a").nth(4).click();
  await expect(page.locator(".compact select")).toHaveValue("4");
  await page.locator(".compact select").selectOption("1");
  await page.getByText("Discuss this service").click();
  await expect(page.locator("#category")).toHaveValue(services[1].title);
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("form [role=alert]")).toHaveCount(3);
  await expect(page.locator("#description")).toBeFocused();
  expect((await page.locator("#description").boundingBox())!.y).toBeGreaterThan(64);
  await page.locator("#description").fill("Schedule site visits without clashes");
  await page.locator("#name").fill("Demo");
  await page.locator("#email").fill("invalid");
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("#email")).toBeFocused();
  await page.locator("#email").fill("demo@example.org");
  await page.locator("form summary").click();
  await page.locator("#budget").fill("Open");
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("form")).toHaveAttribute("aria-busy", "true");
  await expect(page.getByText("Your project brief")).toBeVisible();
  await page.getByText("Copy brief").click();
  await expect(page.getByText("Copied to clipboard.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Schedule site visits");
  await page.getByText("Edit inquiry").click();
  await expect(page.locator("#budget")).toHaveValue("Open");
});
test("unknown query, empty validation and reduced motion", async ({ page }) => {
  await page.goto("/contact/?service=unknown");
  await expect(page.locator("#category")).toHaveValue("");
  await page.getByText("Preview inquiry").click();
  await expect(page.locator("form [role=alert]")).toHaveCount(4);
  await expect(page.locator("#category")).toBeFocused();
  await page.goto("/");
  expect(await page.locator(".crossRoute i").evaluate((el) => getComputedStyle(el).animationName)).toBe(
    "none",
  );
});
test("route change during motion and playback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator(".play").click();
  await page.locator("header").getByText("Approach").click();
  await expect(page.locator(".phaseNav")).toBeVisible();
});
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test("responsive layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/contact/") await expect(page.locator("#category")).toBeVisible();
      if (route === "/capabilities/") await expect(page.locator(".serviceView")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      const issues = await page.evaluate(() => {
        const errors: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth) errors.push("page overflow");
        for (const el of document.querySelectorAll(
          "h1,h2,h3,p,a,button,input,textarea,select,summary,figcaption",
        )) {
          const r = el.getBoundingClientRect();
          if (!r.width || el.closest("[inert]") || getComputedStyle(el).visibility === "hidden")
            continue;
          if (
            r.left < -1 ||
            r.right > innerWidth + 1 ||
            (!(el instanceof HTMLInputElement) && el.scrollWidth > el.clientWidth + 2 && el.clientWidth)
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
    if (route === "/contact/") await expect(page.locator("#category")).toBeVisible();
    if (route === "/capabilities/") await expect(page.locator(".serviceView")).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
  });

test.describe("touch controls", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 754 } });
  test("small phone annotations, playback controls, workflow and phase links", async ({ page }) => {
    await page.goto("/");
    for (const button of await page.locator(".stop button").all()) {
      await button.tap();
      await expect(page.locator(".note:visible")).toBeInViewport({ ratio: 1 });
    }
    await page.locator(".track label").nth(2).tap();
    await expect(page.locator(".shipment")).toContainText("In transit");
    await page.getByLabel("Next step").tap();
    await expect(page.locator(".facts")).toContainText("Due tomorrow");
    await page.getByText("See how the parts connect").tap();
    await page.locator(".phonePath select").selectOption("3");
    await expect(page.locator(".inspect h2")).toHaveText("Rules");
    await page.goto("/approach/");
    await page.locator(".phaseText a").tap();
    await expect(page.locator(".phaseText h2")).toHaveText("Architect");
    await expect(page.locator(".phaseNav")).toBeInViewport({ ratio: 1 });
  });
});
test("keyboard path through service, validation, preview and edit", async ({ page }) => {
  await page.goto("/capabilities/");
  await page.locator(".index a").nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".serviceView h2")).toHaveText(services[1].title);
  await page.locator(".serviceView .cta").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#category")).toHaveValue(services[1].title);
  await page.locator("form button[type=submit]").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#description")).toBeFocused();
  await page.keyboard.type("Schedule two visits with a break between them.");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Demo");
  await page.keyboard.press("Tab");
  await page.keyboard.type("demo@example.org");
  await page.keyboard.press("Enter");
  await expect(page.locator(".brief h2")).toBeFocused();
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  await expect(page.getByText("Edit inquiry")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#category")).toBeFocused();
});
