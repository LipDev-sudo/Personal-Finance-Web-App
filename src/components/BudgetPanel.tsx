import { useState } from "react";
import { formatCurrency } from "../format";

interface BudgetPanelProps {
  spent: number;
}

const MONTHLY_LIMIT = 12000;

export function BudgetPanel({ spent }: BudgetPanelProps) {
  const [showGuidance, setShowGuidance] = useState(false);
  const available = Math.max(0, MONTHLY_LIMIT - spent);
  const percentage = Math.min(100, (spent / MONTHLY_LIMIT) * 100);
  const suggestedDailyAmount = available / 7;

  return (
    <section className="panel budget-panel" aria-labelledby="budget-title">
      <div className="section-heading">
        <div>
          <h2 id="budget-title">Limite mensal</h2>
          <p>Atualizado em 24/07/2026</p>
        </div>
        <strong>{percentage.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</strong>
      </div>
      <p className="budget-value"><strong>{formatCurrency(spent)}</strong> de R$ 12.000,00</p>
      <div className="progress-track" role="progressbar" aria-label="Limite mensal utilizado" aria-valuemin={0} aria-valuemax={MONTHLY_LIMIT} aria-valuenow={Math.min(spent, MONTHLY_LIMIT)}>
        <span style={{ width: `${percentage}%` }} />
      </div>
      <dl className="budget-stats">
        <div><dt>Disponível</dt><dd>{formatCurrency(available)}</dd></div>
        <div><dt>Dias restantes</dt><dd>7 dias</dd></div>
        <div><dt>Média diária sugerida</dt><dd>{formatCurrency(suggestedDailyAmount)}</dd></div>
      </dl>
      {showGuidance ? (
        <p className="budget-guidance" role="status">
          Para permanecer dentro do limite, mantenha as próximas despesas em até {formatCurrency(suggestedDailyAmount)} por dia.
        </p>
      ) : null}
      <button className="button button--outline button--full" type="button" onClick={() => setShowGuidance((value) => !value)}>
        {showGuidance ? "Ocultar orientação" : "Ver planejamento"}
      </button>
    </section>
  );
}
