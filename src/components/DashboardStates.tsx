import { Icon } from "./Icon";

export function LoadingState() {
  return (
    <main className="state-page" aria-busy="true" aria-live="polite">
      <span className="sr-only">Carregando resumo</span>
      <div className="skeleton skeleton-title" />
      <div className="skeleton-grid">
        {Array.from({ length: 4 }, (_, index) => <div className="skeleton skeleton-card" key={index} />)}
      </div>
      <div className="skeleton-columns">
        <div className="skeleton skeleton-chart" />
        <div className="skeleton skeleton-chart" />
      </div>
      <div className="skeleton skeleton-table" />
    </main>
  );
}

interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <main className="state-page state-page--center" role="alert">
      <span className="state-icon state-icon--error"><Icon name="alert" size={32} /></span>
      <h1>Não foi possível carregar o resumo</h1>
      <p>Ocorreu um problema ao preparar os dados demonstrativos. Tente novamente.</p>
      <button className="button button--danger" type="button" onClick={onRetry}>Tentar novamente</button>
    </main>
  );
}
