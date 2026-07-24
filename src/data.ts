import type { Transaction } from "./types";

export const initialTransactions: Transaction[] = [
  {
    id: 1,
    description: "Salário mensal",
    category: "Receita",
    date: "2026-07-05",
    amount: 8500,
    kind: "income",
  },
  {
    id: 2,
    description: "Mercado Aurora",
    category: "Alimentação",
    date: "2026-07-18",
    amount: 286.4,
    kind: "expense",
  },
  {
    id: 3,
    description: "Internet residencial",
    category: "Moradia",
    date: "2026-07-16",
    amount: 129.9,
    kind: "expense",
  },
  {
    id: 4,
    description: "Projeto Atlas",
    category: "Freelance",
    date: "2026-07-12",
    amount: 2400,
    kind: "income",
  },
];

export const cashflow = [
  { month: "fev.", income: 9800, expenses: 6100 },
  { month: "mar.", income: 10300, expenses: 6700 },
  { month: "abr.", income: 11600, expenses: 7200 },
  { month: "mai.", income: 13500, expenses: 7900 },
  { month: "jun.", income: 15900, expenses: 9100 },
  { month: "jul.", income: 18750, expenses: 9320 },
];
