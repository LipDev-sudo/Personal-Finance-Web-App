import { useDeferredValue, useMemo, useState } from "react";
import { formatCurrency, formatDate } from "../format";
import type { Transaction, TransactionKind } from "../types";
import { Icon } from "./Icon";

type TransactionFilter = "all" | TransactionKind;

interface TransactionListProps {
  transactions: Transaction[];
  onAdd: () => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

export function TransactionList({
  transactions,
  onAdd,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = normalizeSearch(deferredQuery.trim());
    return transactions.filter((transaction) => {
      const matchesKind = filter === "all" || transaction.kind === filter;
      const matchesQuery = !normalizedQuery || normalizeSearch(
        `${transaction.description} ${transaction.category}`,
      ).includes(normalizedQuery);
      return matchesKind && matchesQuery;
    });
  }, [deferredQuery, filter, transactions]);

  const hasActiveFilters = filter !== "all" || query.trim().length > 0;
  const visibleTransactions = showAll || hasActiveFilters
    ? filteredTransactions
    : filteredTransactions.slice(0, 6);

  function clearFilters() {
    setFilter("all");
    setQuery("");
  }

  if (transactions.length === 0) {
    return (
      <section className="panel empty-state" aria-labelledby="transactions-title">
        <span className="state-icon"><Icon name="file" size={28} /></span>
        <h2 id="transactions-title">Nenhuma transação neste período</h2>
        <p>Adicione uma receita ou despesa para começar a visualizar o seu mês.</p>
        <button className="button button--primary" type="button" onClick={onAdd}>
          <Icon name="plus" /> Adicionar transação
        </button>
      </section>
    );
  }

  return (
    <section className="panel transactions-panel" aria-labelledby="transactions-title">
      <div className="section-heading">
        <div>
          <h2 id="transactions-title">Transações</h2>
          <p>{transactions.length} movimentações demonstrativas em julho</p>
        </div>
        {filteredTransactions.length > 6 && !hasActiveFilters ? (
          <button className="text-button" type="button" onClick={() => setShowAll((value) => !value)}>
            {showAll ? "Ver recentes" : "Ver todas"}
          </button>
        ) : null}
      </div>

      <div className="transaction-toolbar">
        <label className="transaction-search">
          <span className="sr-only">Buscar transação</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por descrição ou categoria"
          />
        </label>
        <div className="transaction-filters" role="group" aria-label="Filtrar por tipo">
          {([
            ["all", "Todas"],
            ["income", "Entradas"],
            ["expense", "Saídas"],
          ] as const).map(([value, label]) => (
            <button
              type="button"
              className={filter === value ? "active" : ""}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              key={value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="filter-result" role="status">
        {filteredTransactions.length} {filteredTransactions.length === 1 ? "resultado" : "resultados"}
      </p>

      {visibleTransactions.length === 0 ? (
        <div className="filtered-empty">
          <strong>Nenhuma transação encontrada</strong>
          <p>Ajuste a busca ou remova os filtros aplicados.</p>
          <button className="button button--outline" type="button" onClick={clearFilters}>
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="transactions-table" role="table" aria-label="Transações de julho de 2026">
          <div className="transaction-header" role="row">
            <span role="columnheader">Descrição</span>
            <span role="columnheader">Categoria</span>
            <span role="columnheader">Data</span>
            <span role="columnheader">Valor</span>
            <span className="sr-only" role="columnheader">Ações</span>
          </div>
          {visibleTransactions.map((transaction) => (
            <div className="transaction-row" role="row" key={transaction.id}>
              <div className="transaction-description" role="cell">
                <span className={`transaction-icon transaction-icon--${transaction.kind}`}>
                  <Icon name={transaction.kind === "income" ? "arrowUp" : "arrowDown"} size={18} />
                </span>
                <strong>{transaction.description}</strong>
              </div>
              <span className="transaction-category" role="cell">{transaction.category}</span>
              <time dateTime={transaction.date} role="cell">{formatDate(transaction.date)}</time>
              <strong className={`transaction-amount transaction-amount--${transaction.kind}`} role="cell">
                {transaction.kind === "income" ? "+ " : "− "}{formatCurrency(transaction.amount)}
              </strong>
              <div className="transaction-actions" role="cell">
                <button className="row-action" type="button" onClick={() => onEdit(transaction)} aria-label={`Editar ${transaction.description}`}>
                  <Icon name="edit" size={17} />
                </button>
                <button className="row-action row-action--danger" type="button" onClick={() => onDelete(transaction)} aria-label={`Excluir ${transaction.description}`}>
                  <Icon name="trash" size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
