import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("primary transaction flow works locally", async ({ page }) => {
  await page.goto("/?state=ready");
  await expect(page).toHaveTitle(/Orbe/);
  await expect(page.getByRole("heading", { name: "Visão geral" })).toBeVisible();
  await expect(page.getByText("R$ 12.480,00")).toBeVisible();

  await page.getByRole("button", { name: /Nova transação/ }).first().click();
  const dialog = page.getByRole("dialog", { name: "Nova transação" });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Descrição").fill("Café com cliente");
  await dialog.getByLabel("Valor").fill("42,90");
  await dialog.getByRole("button", { name: "Salvar transação" }).click();

  await expect(dialog).toBeHidden();
  await expect(page.getByText("Café com cliente")).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Transação adicionada");
  await expect(page.getByText("R$ 12.437,10")).toBeVisible();
});

test("empty and error states are actionable", async ({ page }) => {
  await page.goto("/?state=empty");
  await expect(page.getByRole("heading", { name: "Nenhuma transação neste período" })).toBeVisible();
  await page.getByRole("button", { name: "Adicionar transação" }).click();
  await expect(page.getByRole("dialog", { name: "Nova transação" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  await page.goto("/?state=error");
  await expect(page.getByRole("alert")).toContainText("Não foi possível carregar o resumo");
  await page.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(page.getByRole("heading", { name: "Fluxo de caixa" })).toBeVisible();
});

test("dashboard and transaction form have no serious accessibility violations", async ({ page }) => {
  await page.goto("/?state=ready");
  const dashboardResults = await new AxeBuilder({ page }).analyze();
  expect(dashboardResults.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);

  await page.getByRole("button", { name: /Nova transação/ }).first().click();
  const dialogResults = await new AxeBuilder({ page }).include(".transaction-dialog").analyze();
  expect(dialogResults.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
});
