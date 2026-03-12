"use client";

import { useState, useCallback, useEffect } from "react";
import { AmountInput } from "./AmountInput";
import { addTransaction, updateTransaction, getBanks, type Transaction } from "@/lib/storage";
import { CATEGORIES, getCategoriesByType, type Category } from "@/lib/categories";
import { formatCurrency, todayISO } from "@/lib/formatters";

interface TransactionFormProps {
  editingTransaction?: Transaction | null;
  onSaved: () => void;
  onCancelEdit?: () => void;
}

type TxType = "expense" | "income" | "transfer";

const TX_TYPES: { value: TxType; label: string }[] = [
  { value: "expense", label: "Despesa" },
  { value: "income", label: "Receita" },
  { value: "transfer", label: "Transferência" },
];

export function TransactionForm({ editingTransaction, onSaved, onCancelEdit }: TransactionFormProps) {
  const [txType, setTxType] = useState<TxType>("expense");
  const [bank, setBank] = useState("");
  const [date, setDate] = useState(todayISO());
  const [notificationDesc, setNotificationDesc] = useState("");
  const [manualDesc, setManualDesc] = useState("");
  const [showManualDesc, setShowManualDesc] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState(0);
  const [splitPercentage, setSplitPercentage] = useState(0);
  const [banks] = useState(getBanks);

  const isEditing = !!editingTransaction;

  // Preenche formulário quando editando
  useEffect(() => {
    if (editingTransaction) {
      const cat = CATEGORIES.find((c) => c.id === editingTransaction.category);
      setTxType(cat?.type || "expense");
      setBank(editingTransaction.bank);
      setDate(editingTransaction.date);
      setNotificationDesc(editingTransaction.notificationDescription);
      setManualDesc(editingTransaction.manualDescription || "");
      setShowManualDesc(!!editingTransaction.manualDescription);
      setCategory(editingTransaction.category);
      setAmount(editingTransaction.amount);
      setSplitPercentage(editingTransaction.splitPercentage);
    }
  }, [editingTransaction]);

  const resetForm = useCallback(() => {
    setTxType("expense");
    setDate(todayISO());
    setNotificationDesc("");
    setManualDesc("");
    setShowManualDesc(false);
    setCategory("");
    setAmount(0);
    setSplitPercentage(0);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!bank || !notificationDesc || !category || amount <= 0) return;

      const data = {
        bank,
        date,
        notificationDescription: notificationDesc,
        manualDescription: manualDesc || undefined,
        category,
        amount,
        splitPercentage,
      };

      if (isEditing && editingTransaction) {
        updateTransaction(editingTransaction.id, data);
      } else {
        addTransaction(data);
      }

      resetForm();
      onSaved();
    },
    [bank, date, notificationDesc, manualDesc, category, amount, splitPercentage, isEditing, editingTransaction, resetForm, onSaved]
  );

  const filteredCategories = txType === "transfer"
    ? CATEGORIES.filter((c) => c.type === "transfer")
    : getCategoriesByType(txType);

  const partnerAmount = Math.round((amount * splitPercentage) / 100);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Tipo de transação */}
      <div className="flex rounded-xl bg-surface-input p-1 gap-1">
        {TX_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => { setTxType(t.value); setCategory(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              txType === t.value
                ? "bg-primary text-white shadow-primary"
                : "text-text-secondary hover:text-text-floral"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Valor */}
      <div className="py-4 rounded-xl bg-surface-card border border-border-subtle">
        <AmountInput value={amount} onChange={setAmount} />
      </div>

      {/* Banco */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
          Banco
        </label>
        <select
          value={bank}
          onChange={(e) => setBank(e.target.value)}
          required
          className="w-full rounded-lg bg-surface-input border border-border-subtle px-3 py-2.5 text-text-floral text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <option value="">Selecione o banco</option>
          {banks.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      {/* Data */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
          Data
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full rounded-lg bg-surface-input border border-border-subtle px-3 py-2.5 text-text-floral text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {/* Descrição da notificação */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
          Descrição da notificação
        </label>
        <input
          type="text"
          value={notificationDesc}
          onChange={(e) => setNotificationDesc(e.target.value)}
          required
          placeholder="Ex: Compra aprovada - iFood R$ 45,90"
          className="w-full rounded-lg bg-surface-input border border-border-subtle px-3 py-2.5 text-text-floral text-sm placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {/* Descrição manual (colapsável) */}
      {!showManualDesc ? (
        <button
          type="button"
          onClick={() => setShowManualDesc(true)}
          className="text-xs text-primary hover:text-primary-hover transition-colors"
        >
          + Adicionar descrição manual
        </button>
      ) : (
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
            Descrição manual (opcional)
          </label>
          <input
            type="text"
            value={manualDesc}
            onChange={(e) => setManualDesc(e.target.value)}
            placeholder="Sua descrição"
            className="w-full rounded-lg bg-surface-input border border-border-subtle px-3 py-2.5 text-text-floral text-sm placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      )}

      {/* Categoria */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
          Categoria
        </label>
        <div className="grid grid-cols-4 gap-2">
          {filteredCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200 ${
                category === cat.id
                  ? "bg-primary/20 ring-2 ring-primary"
                  : "bg-surface-input hover:bg-surface-dark"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ color: cat.color }}
              >
                {cat.icon}
              </span>
              <span className="text-[10px] text-text-secondary leading-tight text-center">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Split com parceira */}
      <div className="rounded-xl bg-surface-card border border-border-subtle p-4 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            Divisão com parceira
          </label>
          <span className="text-sm font-bold text-primary">{splitPercentage}%</span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={splitPercentage}
          onChange={(e) => setSplitPercentage(Number(e.target.value))}
          className="w-full"
        />

        <div className="flex gap-2">
          {[0, 25, 50, 75, 100].map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => setSplitPercentage(pct)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                splitPercentage === pct
                  ? "bg-primary text-white"
                  : "bg-surface-input text-text-secondary hover:text-text-floral"
              }`}
            >
              {pct}%
            </button>
          ))}
        </div>

        {splitPercentage > 0 && amount > 0 && (
          <div className="flex justify-between text-sm pt-1">
            <span className="text-text-secondary">
              Meu: <span className="text-text-floral font-medium">{formatCurrency(amount - partnerAmount)}</span>
            </span>
            <span className="text-text-secondary">
              Parceira: <span className="text-primary font-medium">{formatCurrency(partnerAmount)}</span>
            </span>
          </div>
        )}
      </div>

      {/* Botões */}
      <div className="flex gap-3 pt-2">
        {isEditing && (
          <button
            type="button"
            onClick={() => { resetForm(); onCancelEdit?.(); }}
            className="flex-1 py-3 rounded-xl bg-surface-input text-text-secondary font-medium text-sm transition-all duration-200 active:scale-[0.98]"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          disabled={!bank || !notificationDesc || !category || amount <= 0}
          className="flex-1 py-3 rounded-xl bg-primary text-white font-semibold text-sm shadow-primary transition-all duration-200 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isEditing ? "Atualizar" : "Salvar"}
        </button>
      </div>
    </form>
  );
}
