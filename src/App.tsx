import { useEffect, useMemo, useState } from "react";
import { BudgetPanel } from "./components/BudgetPanel";
import { CashflowChart } from "./components/CashflowChart";
import { ErrorState, LoadingState } from "./components/DashboardStates";
import { Icon } from "./components/Icon";
import { SummaryCard } from "./components/SummaryCard";
import { TransactionList } from "./components/TransactionList";
import { TransactionModal } from "./components/TransactionModal";
import { initialTransactions } from "./data";
import { formatCurrency } from "./format";
import type { DashboardState, Transaction } from "./types";

const stateOptions: DashboardState[] = ["ready", "loading", "empty", "error"];

function getInitialState(): DashboardState {
  const requested = new URLSearchParams(window.location.search).get("state") as DashboardState | null;
  return requested && stateOptions.includes(requested) ? requested : "loading";
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigation = [
    { label: "Visão geral", icon: "home" as const, active: true },
    { label: "Transações", icon: "transactions" as const },
    { label: "Planejamento", icon: "plan" as const },
    { label: "Configurações", icon: "settings" as const },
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
            <button className={item.active ? "active" : ""} aria-current={item.active ? "page" : undefined} type="button" key={item.label}>
              <Icon name={item.icon} size={22} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-mode"><Icon name="monitor" size={22} />Modo demonstrativo</div>
      </aside>
    </>
  );
}

export function App() {
  const [dashboardState, setDashboardState] = useState<DashboardState>(getInitialState);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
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
    document.body.style.overflow = isModalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isModalOpen]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const displayedTransactions = dashboardState === "empty" ? [] : transactions;
  const balance = useMemo(
    () => 12480 + transactions
      .slice(0, Math.max(0, transactions.length - initialTransactions.length))
      .reduce((total, transaction) => {
      return total + (transaction.kind === "income" ? transaction.amount : -transaction.amount);
    }, 0),
    [transactions],
  );

  function saveTransaction(transaction: Transaction) {
    setTransactions((current) => [transaction, ...current]);
    setDashboardState("ready");
    setIsModalOpen(false);
    setToast("Transação adicionada à demonstração.");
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
            <button className="button button--primary new-transaction" type="button" onClick={() => setIsModalOpen(true)}>
              <Icon name="plus" size={21} /> Nova transação
            </button>
            <button className="icon-button" type="button" aria-label="Notificações">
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
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {dashboardState === "loading" ? <LoadingState /> : null}
        {dashboardState === "error" ? <ErrorState onRetry={() => setDashboardState("ready")} /> : null}
        {dashboardState === "ready" || dashboardState === "empty" ? (
          <main id="main-content" className="dashboard" tabIndex={-1}>
            <button className="button button--primary mobile-new-transaction" type="button" onClick={() => setIsModalOpen(true)}>
              <Icon name="plus" size={21} /> Nova transação
            </button>
            <section className="summary-grid" aria-label="Resumo financeiro de julho">
              <SummaryCard
                label="Saldo disponível"
                value={formatCurrency(balance)}
                icon="wallet"
                tone="positive"
                featured
                detail={<><strong>+8,4%</strong> vs. junho</>}
              />
              <SummaryCard label="Receitas" value="R$ 18.750,00" icon="arrowUp" tone="positive" />
              <SummaryCard label="Despesas" value="R$ 9.320,00" icon="arrowDown" tone="negative" />
              <SummaryCard label="Reserva mensal" value="R$ 3.600,00" icon="shield" />
            </section>
            <div className="dashboard-columns">
              <CashflowChart />
              <BudgetPanel />
            </div>
            <TransactionList transactions={displayedTransactions} onAdd={() => setIsModalOpen(true)} />
            <footer>Demonstração local · Nenhum dado bancário conectado</footer>
          </main>
        ) : null}
      </div>
      {isModalOpen ? <TransactionModal onClose={() => setIsModalOpen(false)} onSave={saveTransaction} /> : null}
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </div>
  );
}
