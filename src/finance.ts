import type { Transaction } from "./types";

export interface FinancialTotals {
  income: number;
  expenses: number;
  result: number;
  balance: number;
}

export function calculateFinancialTotals(
  transactions: Transaction[],
  openingBalance: number,
): FinancialTotals {
  let income = 0;
  let expenses = 0;

  for (const transaction of transactions) {
    if (transaction.kind === "income") {
      income += transaction.amount;
    } else {
      expenses += transaction.amount;
    }
  }

  const result = income - expenses;

  return {
    income,
    expenses,
    result,
    balance: openingBalance + result,
  };
}

export function sortTransactions(transactions: Transaction[]) {
  return [...transactions].sort((left, right) => {
    const dateComparison = right.date.localeCompare(left.date);
    return dateComparison || right.id - left.id;
  });
}
