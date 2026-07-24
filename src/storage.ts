import { initialTransactions } from "./data";
import type { Transaction } from "./types";

const STORAGE_KEY = "orbe-finance-demo:v1";
const STORAGE_VERSION = 1;

interface StoredTransactions {
  version: number;
  transactions: Transaction[];
}

function isTransaction(value: unknown): value is Transaction {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Transaction>;
  return (
    typeof candidate.id === "number" &&
    typeof candidate.description === "string" &&
    typeof candidate.category === "string" &&
    typeof candidate.date === "string" &&
    typeof candidate.amount === "number" &&
    candidate.amount > 0 &&
    (candidate.kind === "income" || candidate.kind === "expense")
  );
}

export function loadTransactions(): Transaction[] {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) return initialTransactions;

    const parsed = JSON.parse(rawValue) as Partial<StoredTransactions>;
    if (
      parsed.version !== STORAGE_VERSION ||
      !Array.isArray(parsed.transactions) ||
      !parsed.transactions.every(isTransaction)
    ) {
      return initialTransactions;
    }

    return parsed.transactions;
  } catch {
    return initialTransactions;
  }
}

export function saveTransactions(transactions: Transaction[]) {
  const value: StoredTransactions = {
    version: STORAGE_VERSION,
    transactions,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // The demo remains usable in memory when storage is unavailable.
  }
}

export function resetStoredTransactions() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The caller also resets in-memory state.
  }
}
