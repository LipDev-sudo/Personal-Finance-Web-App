import { formatCurrency, formatDate } from "../format";
import type { Transaction } from "../types";
import { Icon } from "./Icon";

interface TransactionListProps {
  transactions: Transaction[];
  onAdd: () => void;
}

export function TransactionList({ transactions, onAdd }: TransactionListProps) {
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
          <h2 id="transactions-title">Transações recentes</h2>
          <p>{transactions.length} movimentações demonstrativas</p>
        </div>
        <button className="text-button" type="button">Ver todas</button>
      </div>
      <div className="transactions-table" role="table" aria-label="Transações recentes">
        <div className="transaction-header" role="row">
          <span role="columnheader">Descrição</span>
          <span role="columnheader">Categoria</span>
          <span role="columnheader">Data</span>
          <span role="columnheader">Valor</span>
        </div>
        {transactions.slice(0, 6).map((transaction) => (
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
          </div>
        ))}
      </div>
    </section>
  );
}
