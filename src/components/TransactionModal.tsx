import { useEffect, useId, useRef, useState } from "react";
import { expenseCategories, incomeCategories } from "../data";
import type { Transaction, TransactionKind } from "../types";
import { Icon } from "./Icon";

interface TransactionModalProps {
  transaction?: Transaction;
  onClose: () => void;
  onSave: (transaction: Transaction) => void;
}

export function TransactionModal({ transaction, onClose, onSave }: TransactionModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<TransactionKind>(transaction?.kind ?? "expense");
  const [description, setDescription] = useState(transaction?.description ?? "");
  const [value, setValue] = useState(
    transaction ? transaction.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) : "",
  );
  const [category, setCategory] = useState(transaction?.category ?? expenseCategories[0]);
  const [date, setDate] = useState(transaction?.date ?? "2026-07-24");
  const [error, setError] = useState("");
  const isEditing = Boolean(transaction);
  const availableCategories = kind === "income" ? incomeCategories : expenseCategories;

  useEffect(() => {
    descriptionRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, input, select"));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const numericValue = Number(value.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, ""));
    if (!description.trim() || !numericValue || numericValue <= 0) {
      setError("Preencha a descrição e informe um valor maior que zero.");
      return;
    }
    onSave({
      id: transaction?.id ?? Date.now(),
      description: description.trim(),
      amount: numericValue,
      category,
      date,
      kind,
    });
  }

  function handleKindChange(nextKind: TransactionKind) {
    setKind(nextKind);
    setCategory(nextKind === "income" ? incomeCategories[0] : expenseCategories[0]);
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="transaction-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
        <div className="dialog-handle" aria-hidden="true" />
        <div className="dialog-heading">
          <div>
            <h2 id={titleId}>{isEditing ? "Editar transação" : "Nova transação"}</h2>
            <p>{isEditing ? "Atualize os dados desta movimentação." : "Registre uma movimentação demonstrativa."}</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Fechar">
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="kind-switch" role="group" aria-label="Tipo da transação">
            <button type="button" className={kind === "income" ? "selected" : ""} aria-pressed={kind === "income"} onClick={() => handleKindChange("income")}>
              <Icon name="arrowUp" /> Receita
            </button>
            <button type="button" className={kind === "expense" ? "selected expense" : ""} aria-pressed={kind === "expense"} onClick={() => handleKindChange("expense")}>
              <Icon name="arrowDown" /> Despesa
            </button>
          </div>
          <label>
            Descrição
            <input ref={descriptionRef} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Ex.: Café com cliente" autoComplete="off" />
          </label>
          <label>
            Valor
            <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="R$ 0,00" inputMode="decimal" />
          </label>
          <div className="form-row">
            <label>
              Categoria
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {availableCategories.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>
              Data
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
          </div>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <p className="privacy-note"><Icon name="shield" size={18} /> Os dados ficam apenas nesta demonstração.</p>
          <div className="dialog-actions">
            <button className="button button--outline" type="button" onClick={onClose}>Cancelar</button>
            <button className="button button--primary" type="submit">{isEditing ? "Salvar alterações" : "Salvar transação"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
