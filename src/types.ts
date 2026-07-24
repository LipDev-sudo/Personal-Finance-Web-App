export type TransactionKind = "income" | "expense";

export interface Transaction {
  id: number;
  description: string;
  category: string;
  date: string;
  amount: number;
  kind: TransactionKind;
}

export type DashboardState = "ready" | "loading" | "empty" | "error";
