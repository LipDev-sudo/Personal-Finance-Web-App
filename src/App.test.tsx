import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

describe("Orbe dashboard", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/?state=ready");
  });

  it("renders the demonstrative financial summary", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Visão geral" })).toBeInTheDocument();
    expect(screen.getByText("R$ 12.480,00")).toBeInTheDocument();
    expect(screen.getByText("Mercado Aurora")).toBeInTheDocument();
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
    expect(screen.getByRole("status")).toHaveTextContent("Transação adicionada");
    expect(screen.getByText("R$ 12.437,10")).toBeInTheDocument();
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
