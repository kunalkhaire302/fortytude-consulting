import { test, expect } from "@playwright/test";
test.use({ reducedMotion: "no-preference" });
test("scrub both ways, restore a mid-page reload and resize to landscape", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1366, height: 830 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const line = page.locator(".dropLine");
  async function scrub(y: number) {
    return line.evaluate(async (el, n) => {
      window.scrollTo({ top: n, behavior: "instant" });
      await new Promise<void>((done) =>
        requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
      );
      return el.getBoundingClientRect().height;
    }, y);
  }
  const initial = await scrub(0);
  await expect(page.locator(".circuit li").first()).toHaveCSS("opacity","1");
  const mid = await scrub(340);
  const end = await scrub(850);
  expect(end).toBeGreaterThan(initial + 40);
  expect(mid).toBeGreaterThanOrEqual(initial);
  expect(mid).toBeLessThanOrEqual(end);
  await page.evaluate(() => {
    for (const top of [1500, 60, 2700, 220, 1800]) window.scrollTo({ top, behavior: "instant" });
  });
  expect(await scrub(0)).toBeCloseTo(initial, 0);
  await scrub(980);
  await page.reload();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
  for (const width of [844, 667]) {
    await page.setViewportSize({ width, height: 375 });
    await page.locator(".circuit").scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.locator("footer .cta").click();
  await expect(page.locator("#category")).toBeVisible();
  await page.goBack();
  await expect(page.locator(".circuit li")).toHaveCount(4);
  expect(errors).toEqual([]);
});
test("slow artwork does not block the consultation action", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  await page.route(/(crossing|valley)-.*webp/, async (route) => {
    await gate;
    await route.continue().catch(() => {});
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  try {
    await expect(page.locator(".heroCopy .cta")).toBeInViewport();
    await page.locator(".heroCopy .cta").click({ timeout: 5000 });
    await expect(page.locator("#category")).toBeVisible();
  } finally {
    release();
  }
});
test("phone path preserves all nine choices and technical notes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/agent-harnesses/");
  const picker = page.locator(".phonePath select");
  await page.getByText("Technical notes").click();
  for (let i = 0; i < 9; i++) {
    await picker.selectOption(String(i));
    await expect(page.locator(".inspect h2")).toHaveText(
      (await picker.locator("option").nth(i).innerText()).slice(3),
    );
    await expect(page.locator(".inspect details p")).toBeVisible();
  }
});

test("service link is current before the next tap on a throttled phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto("/capabilities/");
  const picked = await page.locator(".compact select").evaluate(async (node: HTMLSelectElement) => {
    node.value = "3";
    node.dispatchEvent(new Event("change", { bubbles: true }));
    await Promise.resolve();
    return document.querySelector<HTMLAnchorElement>(".serviceView .cta")?.search;
  });
  expect(new URLSearchParams(picked).get("service")).toBe("Web and mobile applications");
  await page.locator(".serviceView .cta").click();
  await expect(page.locator("#category")).toHaveValue("Web and mobile applications");
});
