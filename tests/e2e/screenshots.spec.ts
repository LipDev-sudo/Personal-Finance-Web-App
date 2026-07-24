import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!window.sessionStorage.getItem("orbe-e2e-session")) {
      window.localStorage.clear();
      window.sessionStorage.setItem("orbe-e2e-session", "ready");
    }
  });
});

test("capture implementation evidence", async ({ page }, testInfo) => {
  await page.goto("/?state=ready");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  const isMobile = testInfo.project.name.includes("mobile");
  await page.screenshot({
    path: `docs/evidence/screenshots/dashboard-${isMobile ? "mobile" : "desktop"}-after.png`,
    fullPage: true,
  });

  if (isMobile) {
    await page.getByRole("button", { name: /Nova transação/ }).first().click();
    await expect(page.getByRole("dialog", { name: "Nova transação" })).toBeVisible();
    await page.screenshot({
      path: "docs/evidence/screenshots/transaction-management-mobile.png",
      fullPage: false,
    });
  }
});
