import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!window.sessionStorage.getItem("orbe-e2e-session")) {
      window.localStorage.clear();
      window.sessionStorage.setItem("orbe-e2e-session", "ready");
    }
  });
});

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
  await expect(page.getByText("Transação adicionada com sucesso.")).toBeVisible();
  await expect(page.getByText("R$ 12.437,10")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Café com cliente")).toBeVisible();
  await expect(page.getByText("R$ 12.437,10")).toBeVisible();

  await page.getByRole("button", { name: "Editar Café com cliente" }).click();
  const editDialog = page.getByRole("dialog", { name: "Editar transação" });
  await editDialog.getByLabel("Descrição").fill("Café com equipe");
  await editDialog.getByRole("button", { name: "Salvar alterações" }).click();
  await expect(page.getByText("Café com equipe")).toBeVisible();

  await page.getByRole("button", { name: "Excluir Café com equipe" }).click();
  const confirmDialog = page.getByRole("alertdialog", { name: "Excluir transação?" });
  await expect(confirmDialog).toBeVisible();
  await confirmDialog.getByRole("button", { name: "Excluir transação" }).click();
  await expect(page.getByText("Café com equipe")).toBeHidden();
  await expect(page.getByText("R$ 12.480,00")).toBeVisible();
});

test("transaction filters provide a clear empty result and recovery", async ({ page }) => {
  await page.goto("/?state=ready");
  await page.getByRole("button", { name: "Saídas" }).click();
  await page.getByRole("searchbox", { name: "Buscar transação" }).fill("energia");
  await expect(page.getByText("Energia elétrica")).toBeVisible();
  await expect(page.locator(".filter-result")).toContainText("1 resultado");

  await page.getByRole("searchbox", { name: "Buscar transação" }).fill("inexistente");
  await expect(page.getByText("Nenhuma transação encontrada")).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.getByText("Bônus semestral")).toBeVisible();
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
