const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatCurrency(value: number) {
  return currencyFormatter.format(value).replace(/\u00a0/g, " ");
}

export function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T12:00:00Z`)).replace(" de ", " ");
}
