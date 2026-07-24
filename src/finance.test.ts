import { describe, expect, it } from "vitest";
import { initialTransactions, openingBalance } from "./data";
import { calculateFinancialTotals, sortTransactions } from "./finance";

describe("financial calculations", () => {
  it("keeps the demonstrative dataset internally coherent", () => {
    expect(calculateFinancialTotals(initialTransactions, openingBalance)).toEqual({
      income: 18750,
      expenses: 9320,
      result: 9430,
      balance: 12480,
    });
  });

  it("derives totals after a new expense", () => {
    const totals = calculateFinancialTotals([
      ...initialTransactions,
      {
        id: 99,
        description: "Café com cliente",
        category: "Alimentação",
        date: "2026-07-24",
        amount: 42.9,
        kind: "expense",
      },
    ], openingBalance);

    expect(totals.balance).toBeCloseTo(12437.1);
    expect(totals.result).toBeCloseTo(9387.1);
  });

  it("sorts the newest transaction first", () => {
    const sorted = sortTransactions([
      initialTransactions.at(-1)!,
      initialTransactions[0],
    ]);
    expect(sorted[0].date).toBe("2026-07-24");
  });
});
