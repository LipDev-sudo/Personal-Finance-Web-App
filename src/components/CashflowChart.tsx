import { useId, useState } from "react";
import { cashflow } from "../data";

export function CashflowChart() {
  const [period, setPeriod] = useState<"6" | "12">("6");
  const titleId = useId();
  const max = 20000;

  return (
    <section className="panel chart-panel" aria-labelledby={titleId}>
      <div className="section-heading">
        <div>
          <h2 id={titleId}>Fluxo de caixa</h2>
          <p>Receitas e despesas mensais</p>
        </div>
        <div className="period-tabs" role="group" aria-label="Período do gráfico">
          <button className={period === "6" ? "active" : ""} onClick={() => setPeriod("6")} aria-pressed={period === "6"}>6 meses</button>
          <button className={period === "12" ? "active" : ""} onClick={() => setPeriod("12")} aria-pressed={period === "12"}>12 meses</button>
        </div>
      </div>
      <div className="chart-legend" aria-hidden="true">
        <span><i className="legend-swatch income" />Receitas</span>
        <span><i className="legend-swatch expense" />Despesas</span>
        <span><i className="legend-line" />Meta de reserva</span>
      </div>
      <div className="chart-wrap">
        <svg className="cashflow-chart" viewBox="0 0 680 255" role="img" aria-labelledby={`${titleId}-svg`}>
          <title id={`${titleId}-svg`}>Receitas e despesas de fevereiro a julho de 2026. Receitas sobem de R$ 9.800 para R$ 18.750; despesas sobem de R$ 6.100 para R$ 9.320.</title>
          {[0, 5000, 10000, 15000, 20000].map((tick, index) => {
            const y = 218 - (tick / max) * 180;
            return (
              <g key={tick}>
                <line x1="52" y1={y} x2="660" y2={y} className="grid-line" />
                <text x="4" y={y + 4} className="axis-label">{index === 0 ? "R$ 0" : `R$ ${tick / 1000} mil`}</text>
              </g>
            );
          })}
          <line x1="52" y1="110" x2="660" y2="110" className="goal-line" />
          {cashflow.map((item, index) => {
            const x = 80 + index * 98;
            const incomeHeight = (item.income / max) * 180;
            const expenseHeight = (item.expenses / max) * 180;
            return (
              <g key={item.month}>
                <rect x={x} y={218 - incomeHeight} width="26" height={incomeHeight} rx="3" className="bar-income" />
                <rect x={x + 31} y={218 - expenseHeight} width="26" height={expenseHeight} rx="3" className="bar-expense" />
                <text x={x + 28} y="244" textAnchor="middle" className="axis-label">{item.month}</text>
              </g>
            );
          })}
        </svg>
      </div>
      {period === "12" ? <p className="chart-note" role="status">A visualização anual usa a mesma série demonstrativa disponível.</p> : null}
    </section>
  );
}
