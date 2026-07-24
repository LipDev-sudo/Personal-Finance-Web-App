import { expect, test } from "@playwright/test";

test("capture implementation evidence", async ({ page }, testInfo) => {
  await page.goto("/?state=ready");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  const isMobile = testInfo.project.name.includes("mobile");
  await page.screenshot({
    path: `docs/evidence/screenshots/dashboard-${isMobile ? "mobile" : "desktop"}.png`,
    fullPage: true,
  });

  if (isMobile) {
    await page.getByRole("button", { name: /Nova transação/ }).first().click();
    await expect(page.getByRole("dialog", { name: "Nova transação" })).toBeVisible();
    await page.screenshot({
      path: "docs/evidence/screenshots/transaction-form-mobile.png",
      fullPage: false,
    });
  }
});
