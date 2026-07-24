import { Icon } from "./Icon";

interface SummaryCardProps {
  label: string;
  value: string;
  icon: "wallet" | "arrowUp" | "arrowDown" | "shield";
  tone?: "positive" | "negative" | "neutral";
  detail?: React.ReactNode;
  featured?: boolean;
}

export function SummaryCard({
  label,
  value,
  icon,
  tone = "neutral",
  detail,
  featured = false,
}: SummaryCardProps) {
  return (
    <article className={`summary-card summary-card--${tone} ${featured ? "summary-card--featured" : ""}`}>
      <span className="summary-card__icon"><Icon name={icon} size={24} /></span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        {detail ? <div className="summary-card__detail">{detail}</div> : null}
      </div>
    </article>
  );
}
