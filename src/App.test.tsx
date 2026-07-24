import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

describe("Orbe dashboard", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/?state=ready");
  });

  it("renders the demonstrative financial summary", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Visão geral" })).toBeInTheDocument();
    expect(screen.getByText("R$ 12.480,00")).toBeInTheDocument();
    expect(screen.getByText("Mercado Aurora")).toBeInTheDocument();
    expect(screen.getByText("R$ 9.430,00")).toBeInTheDocument();
    expect(screen.getByText(/Nenhum dado bancário conectado/)).toBeInTheDocument();
  });

  it("adds a local expense through the primary flow", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("button", { name: /Nova transação/ })[0]);
    const dialog = screen.getByRole("dialog", { name: "Nova transação" });
    await user.type(within(dialog).getByLabelText("Descrição"), "Café com cliente");
    await user.type(within(dialog).getByLabelText("Valor"), "42,90");
    await user.click(within(dialog).getByRole("button", { name: "Salvar transação" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getByText("Café com cliente")).toBeInTheDocument();
    expect(screen.getByText("Transação adicionada com sucesso.")).toBeInTheDocument();
    expect(screen.getByText("R$ 12.437,10")).toBeInTheDocument();
  });

  it("edits and deletes a transaction with confirmation", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Editar Mercado Aurora" }));
    const editDialog = screen.getByRole("dialog", { name: "Editar transação" });
    const description = within(editDialog).getByLabelText("Descrição");
    await user.clear(description);
    await user.type(description, "Mercado Central");
    await user.click(within(editDialog).getByRole("button", { name: "Salvar alterações" }));

    expect(screen.getByText("Mercado Central")).toBeInTheDocument();
    expect(screen.getByText("Transação atualizada com sucesso.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Excluir Mercado Central" }));
    const confirmDialog = screen.getByRole("alertdialog", { name: "Excluir transação?" });
    await user.click(within(confirmDialog).getByRole("button", { name: "Cancelar" }));
    expect(screen.getByText("Mercado Central")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Excluir Mercado Central" }));
    await user.click(screen.getByRole("button", { name: "Excluir transação" }));
    expect(screen.queryByText("Mercado Central")).not.toBeInTheDocument();
    expect(screen.getByText("Transação excluída da demonstração.")).toBeInTheDocument();
  });

  it("filters transactions by type and search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Saídas" }));
    await user.type(screen.getByRole("searchbox", { name: "Buscar transação" }), "energia");

    expect(screen.getByText("Energia elétrica")).toBeInTheDocument();
    expect(screen.queryByText("Bônus semestral")).not.toBeInTheDocument();
    expect(screen.getByText("1 resultado")).toBeInTheDocument();
  });

  it("restores transactions from local storage", async () => {
    const user = userEvent.setup();
    const firstRender = render(<App />);

    await user.click(screen.getAllByRole("button", { name: /Nova transação/ })[0]);
    const dialog = screen.getByRole("dialog", { name: "Nova transação" });
    await user.type(within(dialog).getByLabelText("Descrição"), "Assinatura profissional");
    await user.type(within(dialog).getByLabelText("Valor"), "89,90");
    await user.click(within(dialog).getByRole("button", { name: "Salvar transação" }));
    firstRender.unmount();

    render(<App />);
    expect(screen.getByText("Assinatura profissional")).toBeInTheDocument();
  });

  it("recovers from the error state", async () => {
    window.history.replaceState({}, "", "/?state=error");
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar o resumo");
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(screen.getByRole("heading", { name: "Fluxo de caixa" })).toBeInTheDocument();
  });

  it("shows an actionable empty state", async () => {
    window.history.replaceState({}, "", "/?state=empty");
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole("heading", { name: "Nenhuma transação neste período" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Adicionar transação" }));
    expect(screen.getByRole("dialog", { name: "Nova transação" })).toBeInTheDocument();
  });
});
