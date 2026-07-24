import { useEffect, useMemo, useState } from "react";
import { BudgetPanel } from "./components/BudgetPanel";
import { CashflowChart } from "./components/CashflowChart";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { ErrorState, LoadingState } from "./components/DashboardStates";
import { Icon } from "./components/Icon";
import { SummaryCard } from "./components/SummaryCard";
import { TransactionList } from "./components/TransactionList";
import { TransactionModal } from "./components/TransactionModal";
import { initialTransactions, openingBalance } from "./data";
import { calculateFinancialTotals, sortTransactions } from "./finance";
import { formatCurrency } from "./format";
import { loadTransactions, resetStoredTransactions, saveTransactions } from "./storage";
import type { DashboardState, Transaction } from "./types";

const stateOptions: DashboardState[] = ["ready", "loading", "empty", "error"];

function getInitialState(): DashboardState {
  const requested = new URLSearchParams(window.location.search).get("state") as DashboardState | null;
  return requested && stateOptions.includes(requested) ? requested : "loading";
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigation = [
    { label: "Visão geral", icon: "home" as const, href: "#main-content", active: true },
    { label: "Transações", icon: "transactions" as const, href: "#transactions-title" },
    { label: "Planejamento", icon: "plan" as const, href: "#budget-title" },
  ];

  return (
    <>
      {open ? <button className="mobile-scrim" aria-label="Fechar menu" onClick={onClose} /> : null}
      <aside className={`sidebar ${open ? "sidebar--open" : ""}`} aria-label="Navegação principal">
        <div className="sidebar-brand">
          <span className="brand-mark" aria-hidden="true" />
          <strong>Orbe</strong>
          <button className="icon-button sidebar-close" type="button" onClick={onClose} aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <nav>
          {navigation.map((item) => (
            <a className={item.active ? "active" : ""} aria-current={item.active ? "page" : undefined} href={item.href} onClick={onClose} key={item.label}>
              <Icon name={item.icon} size={22} />
              {item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-mode"><Icon name="monitor" size={22} />Modo demonstrativo</div>
      </aside>
    </>
  );
}

export function App() {
  const [dashboardState, setDashboardState] = useState<DashboardState>(getInitialState);
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [confirmation, setConfirmation] = useState<
    { type: "delete"; transaction: Transaction } | { type: "reset" } | null
  >(null);
  const [isStateMenuOpen, setIsStateMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("state");
    if (requested) return;
    const timer = window.setTimeout(() => setDashboardState("ready"), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isModalOpen || confirmation ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [confirmation, isModalOpen]);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const displayedTransactions = dashboardState === "empty" ? [] : transactions;
  const totals = useMemo(
    () => calculateFinancialTotals(transactions, openingBalance),
    [transactions],
  );

  function saveTransaction(transaction: Transaction) {
    const isEditing = transactions.some((item) => item.id === transaction.id);
    setTransactions((current) => sortTransactions(
      isEditing
        ? current.map((item) => item.id === transaction.id ? transaction : item)
        : [transaction, ...current],
    ));
    setDashboardState("ready");
    setIsModalOpen(false);
    setEditingTransaction(undefined);
    setToast(isEditing ? "Transação atualizada com sucesso." : "Transação adicionada com sucesso.");
  }

  function openCreateTransaction() {
    setEditingTransaction(undefined);
    setIsModalOpen(true);
  }

  function openEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  }

  function closeTransactionModal() {
    setIsModalOpen(false);
    setEditingTransaction(undefined);
  }

  function confirmDestructiveAction() {
    if (confirmation?.type === "delete") {
      setTransactions((current) => current.filter((item) => item.id !== confirmation.transaction.id));
      setToast("Transação excluída da demonstração.");
    }
    if (confirmation?.type === "reset") {
      resetStoredTransactions();
      setTransactions(initialTransactions);
      setDashboardState("ready");
      setToast("Dados demonstrativos restaurados.");
    }
    setConfirmation(null);
  }

  function chooseState(state: DashboardState) {
    setDashboardState(state);
    setIsStateMenuOpen(false);
    setIsSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <Sidebar open={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="app-page">
        <header className="mobile-header">
          <a className="mobile-brand" href="/" aria-label="Orbe — página inicial">
            <span className="brand-mark" aria-hidden="true" />
            <strong>Orbe</strong>
          </a>
          <button className="icon-button" type="button" aria-label="Abrir menu" aria-expanded={isSidebarOpen} onClick={() => setIsSidebarOpen(true)}>
            <Icon name="menu" size={24} />
          </button>
        </header>
        <header className="page-header">
          <div>
            <h1>Visão geral</h1>
            <p>Julho de 2026 · Dados demonstrativos</p>
          </div>
          <div className="page-actions">
            <button className="button button--primary new-transaction" type="button" onClick={openCreateTransaction}>
              <Icon name="plus" size={21} /> Nova transação
            </button>
            <button className="icon-button" type="button" aria-label="Notificações" onClick={() => setToast("Nenhuma notificação pendente.")}>
              <Icon name="bell" />
            </button>
            <div className="state-menu-wrap">
              <button className="icon-button" type="button" aria-label="Opções da demonstração" aria-expanded={isStateMenuOpen} onClick={() => setIsStateMenuOpen((open) => !open)}>
                <Icon name="user" />
              </button>
              {isStateMenuOpen ? (
                <div className="state-menu" role="menu" aria-label="Simular estado da demonstração">
                  <strong>Simular estado</strong>
                  <button role="menuitem" onClick={() => chooseState("ready")}>Resumo preenchido</button>
                  <button role="menuitem" onClick={() => chooseState("loading")}>Carregando</button>
                  <button role="menuitem" onClick={() => chooseState("empty")}>Sem transações</button>
                  <button role="menuitem" onClick={() => chooseState("error")}>Erro de carregamento</button>
                  <button role="menuitem" onClick={() => { setIsStateMenuOpen(false); setConfirmation({ type: "reset" }); }}>Restaurar dados iniciais</button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {dashboardState === "loading" ? <LoadingState /> : null}
        {dashboardState === "error" ? <ErrorState onRetry={() => setDashboardState("ready")} /> : null}
        {dashboardState === "ready" || dashboardState === "empty" ? (
          <main id="main-content" className="dashboard" tabIndex={-1}>
            <button className="button button--primary mobile-new-transaction" type="button" onClick={openCreateTransaction}>
              <Icon name="plus" size={21} /> Nova transação
            </button>
            <section className="summary-grid" aria-label="Resumo financeiro de julho">
              <SummaryCard
                label="Saldo disponível"
                value={formatCurrency(totals.balance)}
                icon="wallet"
                tone="positive"
                featured
                detail={<><strong>+8,4%</strong> vs. junho</>}
              />
              <SummaryCard label="Receitas" value={formatCurrency(totals.income)} icon="arrowUp" tone="positive" />
              <SummaryCard label="Despesas" value={formatCurrency(totals.expenses)} icon="arrowDown" tone="negative" />
              <SummaryCard
                label="Resultado do mês"
                value={formatCurrency(totals.result)}
                icon={totals.result >= 0 ? "arrowUp" : "arrowDown"}
                tone={totals.result >= 0 ? "positive" : "negative"}
                detail="Receitas − despesas"
              />
            </section>
            <div className="dashboard-columns">
              <CashflowChart currentIncome={totals.income} currentExpenses={totals.expenses} />
              <BudgetPanel spent={totals.expenses} />
            </div>
            <TransactionList
              transactions={displayedTransactions}
              onAdd={openCreateTransaction}
              onEdit={openEditTransaction}
              onDelete={(transaction) => setConfirmation({ type: "delete", transaction })}
            />
            <footer>Demonstração local · Dados salvos somente neste navegador · Nenhum dado bancário conectado</footer>
          </main>
        ) : null}
      </div>
      {isModalOpen ? <TransactionModal transaction={editingTransaction} onClose={closeTransactionModal} onSave={saveTransaction} /> : null}
      {confirmation ? (
        <ConfirmDialog
          title={confirmation.type === "delete" ? "Excluir transação?" : "Restaurar dados iniciais?"}
          description={confirmation.type === "delete"
            ? `${confirmation.transaction.description} será removida deste navegador.`
            : "Todas as alterações locais serão substituídas pelos dados demonstrativos originais."
          }
          confirmLabel={confirmation.type === "delete" ? "Excluir transação" : "Restaurar dados"}
          onCancel={() => setConfirmation(null)}
          onConfirm={confirmDestructiveAction}
        />
      ) : null}
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </div>
  );
}
