import type { Transaction } from "./types";

export const initialTransactions: Transaction[] = [
  {
    id: 15,
    description: "Equipamentos de trabalho",
    category: "Compras",
    date: "2026-07-24",
    amount: 2710,
    kind: "expense",
  },
  {
    id: 14,
    description: "Bônus semestral",
    category: "Receita",
    date: "2026-07-22",
    amount: 2750,
    kind: "income",
  },
  {
    id: 13,
    description: "Energia elétrica",
    category: "Moradia",
    date: "2026-07-20",
    amount: 238.7,
    kind: "expense",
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
    id: 12,
    description: "Dividendos",
    category: "Investimentos",
    date: "2026-07-15",
    amount: 750,
    kind: "income",
  },
  {
    id: 4,
    description: "Projeto Atlas",
    category: "Freelance",
    date: "2026-07-12",
    amount: 2400,
    kind: "income",
  },
  {
    id: 11,
    description: "Cinema e jantar",
    category: "Lazer",
    date: "2026-07-10",
    amount: 415,
    kind: "expense",
  },
  {
    id: 10,
    description: "Transporte mensal",
    category: "Transporte",
    date: "2026-07-08",
    amount: 620,
    kind: "expense",
  },
  {
    id: 9,
    description: "Consultoria Norte",
    category: "Freelance",
    date: "2026-07-07",
    amount: 3750,
    kind: "income",
  },
  {
    id: 1,
    description: "Salário mensal",
    category: "Receita",
    date: "2026-07-05",
    amount: 8500,
    kind: "income",
  },
  {
    id: 8,
    description: "Curso de especialização",
    category: "Educação",
    date: "2026-07-04",
    amount: 980,
    kind: "expense",
  },
  {
    id: 7,
    description: "Plano de saúde",
    category: "Saúde",
    date: "2026-07-03",
    amount: 740,
    kind: "expense",
  },
  {
    id: 6,
    description: "Aluguel",
    category: "Moradia",
    date: "2026-07-02",
    amount: 3200,
    kind: "expense",
  },
  {
    id: 5,
    description: "Reembolso de despesas",
    category: "Receita",
    date: "2026-07-01",
    amount: 600,
    kind: "income",
  },
];

export const openingBalance = 3050;

export const incomeCategories = ["Receita", "Freelance", "Investimentos", "Reembolso"];
export const expenseCategories = ["Alimentação", "Moradia", "Transporte", "Saúde", "Educação", "Lazer", "Compras"];

export const cashflow = [
  { month: "fev.", income: 9800, expenses: 6100 },
  { month: "mar.", income: 10300, expenses: 6700 },
  { month: "abr.", income: 11600, expenses: 7200 },
  { month: "mai.", income: 13500, expenses: 7900 },
  { month: "jun.", income: 15900, expenses: 9100 },
  { month: "jul.", income: 18750, expenses: 9320 },
];
