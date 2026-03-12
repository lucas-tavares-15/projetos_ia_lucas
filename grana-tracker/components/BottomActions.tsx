"use client";

import { useCallback } from "react";
import { getTransactions } from "@/lib/storage";
import { getCategoryById } from "@/lib/categories";
import { formatDate } from "@/lib/formatters";

export function BottomActions() {
  const exportJSON = useCallback(() => {
    const transactions = getTransactions();
    const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: "application/json" });
    download(blob, `grana-track-${new Date().toISOString().slice(0, 10)}.json`);
  }, []);

  const exportCSV = useCallback(() => {
    const transactions = getTransactions();
    const header = "Data,Banco,Descrição Notificação,Descrição Manual,Categoria,Valor (R$),% Divisão,Valor Parceira (R$)";
    const rows = transactions.map((tx) => {
      const cat = getCategoryById(tx.category);
      return [
        formatDate(tx.date),
        quote(tx.bank),
        quote(tx.notificationDescription),
        quote(tx.manualDescription || ""),
        quote(cat?.name || tx.category),
        (tx.amount / 100).toFixed(2).replace(".", ","),
        tx.splitPercentage,
        (tx.partnerAmount / 100).toFixed(2).replace(".", ","),
      ].join(";");
    });

    const csv = [header, ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    download(blob, `grana-track-${new Date().toISOString().slice(0, 10)}.csv`);
  }, []);

  return (
    <div className="flex gap-3">
      <button
        onClick={exportJSON}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-card border border-border-subtle text-text-secondary text-sm font-medium transition-all duration-200 hover:bg-surface-dark active:scale-[0.98]"
      >
        <span className="material-symbols-outlined text-[18px]">data_object</span>
        Exportar JSON
      </button>
      <button
        onClick={exportCSV}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-card border border-border-subtle text-text-secondary text-sm font-medium transition-all duration-200 hover:bg-surface-dark active:scale-[0.98]"
      >
        <span className="material-symbols-outlined text-[18px]">table_chart</span>
        Exportar CSV
      </button>
    </div>
  );
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function quote(s: string): string {
  return `"${s.replace(/"/g, '""')}"`;
}
