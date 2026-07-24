export function BudgetPanel() {
  return (
    <section className="panel budget-panel" aria-labelledby="budget-title">
      <div className="section-heading">
        <div>
          <h2 id="budget-title">Limite mensal</h2>
          <p>Atualizado em 24/07/2026</p>
        </div>
        <strong>77,7%</strong>
      </div>
      <p className="budget-value"><strong>R$ 9.320</strong> de R$ 12.000</p>
      <div className="progress-track" role="progressbar" aria-label="Limite mensal utilizado" aria-valuemin={0} aria-valuemax={12000} aria-valuenow={9320}>
        <span />
      </div>
      <dl className="budget-stats">
        <div><dt>Disponível</dt><dd>R$ 2.680,00</dd></div>
        <div><dt>Dias restantes</dt><dd>7 dias</dd></div>
        <div><dt>Média diária sugerida</dt><dd>R$ 382,85</dd></div>
      </dl>
      <button className="button button--outline button--full" type="button">Ver planejamento</button>
    </section>
  );
}
