"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import { type Transaction, deleteTransaction } from "@/lib/storage";
import { getCategoryById } from "@/lib/categories";
import { formatCurrency, formatDate, monthLabel } from "@/lib/formatters";

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onRefresh: () => void;
}

export function TransactionList({ transactions, onEdit, onRefresh }: TransactionListProps) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const touchStartX = useRef(0);
  const [swipedId, setSwipedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const d = new Date(tx.date + "T00:00:00");
      return d.getFullYear() === year && d.getMonth() === month;
    });
  }, [transactions, year, month]);

  const total = useMemo(() => {
    return filtered.reduce((sum, tx) => {
      const cat = getCategoryById(tx.category);
      if (cat?.type === "expense") return sum - tx.amount;
      if (cat?.type === "income") return sum + tx.amount;
      return sum;
    }, 0);
  }, [filtered]);

  const totalPartner = useMemo(() => {
    return filtered.reduce((sum, tx) => sum + tx.partnerAmount, 0);
  }, [filtered]);

  const prevMonth = useCallback(() => {
    if (month === 0) { setMonth(11); setYear(year - 1); }
    else setMonth(month - 1);
  }, [month, year]);

  const nextMonth = useCallback(() => {
    if (month === 11) { setMonth(0); setYear(year + 1); }
    else setMonth(month + 1);
  }, [month, year]);

  const handleDelete = useCallback((id: string) => {
    if (confirmDeleteId === id) {
      deleteTransaction(id);
      setConfirmDeleteId(null);
      setSwipedId(null);
      onRefresh();
    } else {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId(null), 3000);
    }
  }, [confirmDeleteId, onRefresh]);

  const handleTouchStart = useCallback((e: React.TouchEvent, id: string) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent, id: string) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 60) setSwipedId(id);
    else if (diff < -60) setSwipedId(null);
  }, []);

  return (
    <div className="space-y-4">
      {/* Navegação de mês */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevMonth}
          className="p-2 rounded-lg hover:bg-surface-input transition-colors"
        >
          <span className="material-symbols-outlined text-text-secondary text-[20px]">chevron_left</span>
        </button>
        <h2 className="text-sm font-semibold text-text-floral capitalize">
          {monthLabel(year, month)}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 rounded-lg hover:bg-surface-input transition-colors"
        >
          <span className="material-symbols-outlined text-text-secondary text-[20px]">chevron_right</span>
        </button>
      </div>

      {/* Resumo do mês */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-surface-card border border-border-subtle p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-secondary">Saldo do mês</p>
          <p className={`text-lg font-bold ${total >= 0 ? "text-success" : "text-error"}`}>
            {formatCurrency(Math.abs(total))}
          </p>
        </div>
        <div className="rounded-xl bg-surface-card border border-border-subtle p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-text-secondary">Parceira</p>
          <p className="text-lg font-bold text-primary">
            {formatCurrency(totalPartner)}
          </p>
        </div>
      </div>

      {/* Lista */}
      {filtered.length === 0 ? (
        <div className="text-center py-8 text-text-secondary text-sm">
          Nenhuma transação neste mês
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((tx) => {
            const cat = getCategoryById(tx.category);
            const isExpense = cat?.type === "expense";
            const isIncome = cat?.type === "income";
            const isSwiped = swipedId === tx.id;

            return (
              <div
                key={tx.id}
                className="relative overflow-hidden rounded-xl"
                onTouchStart={(e) => handleTouchStart(e, tx.id)}
                onTouchEnd={(e) => handleTouchEnd(e, tx.id)}
              >
                {/* Delete button (revealed on swipe) */}
                <div className="absolute right-0 top-0 bottom-0 flex items-center">
                  <button
                    onClick={() => handleDelete(tx.id)}
                    className={`h-full px-4 flex items-center transition-colors ${
                      confirmDeleteId === tx.id ? "bg-error" : "bg-error/80"
                    }`}
                  >
                    <span className="material-symbols-outlined text-white text-[20px]">
                      {confirmDeleteId === tx.id ? "check" : "delete"}
                    </span>
                  </button>
                </div>

                {/* Transaction card */}
                <div
                  onClick={() => { if (!isSwiped) onEdit(tx); else setSwipedId(null); }}
                  className={`relative bg-surface-card border border-border-subtle p-3 flex items-center gap-3 cursor-pointer hover:bg-surface-dark transition-all duration-200 ${
                    isSwiped ? "-translate-x-14" : "translate-x-0"
                  }`}
                  style={{ borderRadius: "0.75rem" }}
                >
                  {/* Ícone da categoria */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${cat?.color || "#64748b"}20` }}
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ color: cat?.color || "#64748b" }}
                    >
                      {cat?.icon || "receipt"}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-floral truncate">
                      {tx.manualDescription || tx.notificationDescription}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-text-secondary">{formatDate(tx.date)}</span>
                      <span className="text-[10px] text-text-secondary">·</span>
                      <span className="text-[10px] text-text-secondary">{tx.bank}</span>
                      {tx.splitPercentage > 0 && (
                        <>
                          <span className="text-[10px] text-text-secondary">·</span>
                          <span className="text-[10px] text-primary">{tx.splitPercentage}%</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Valor */}
                  <div className="text-right flex-shrink-0">
                    <p className={`text-sm font-semibold ${
                      isExpense ? "text-error" : isIncome ? "text-success" : "text-text-secondary"
                    }`}>
                      {isExpense ? "- " : isIncome ? "+ " : ""}{formatCurrency(tx.amount)}
                    </p>
                    {tx.partnerAmount > 0 && (
                      <p className="text-[10px] text-primary">
                        P: {formatCurrency(tx.partnerAmount)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
