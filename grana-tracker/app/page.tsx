"use client";

import { useState, useCallback, useEffect } from "react";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import { BottomActions } from "@/components/BottomActions";
import { getTransactions, type Transaction } from "@/lib/storage";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [showForm, setShowForm] = useState(true);

  const refresh = useCallback(() => {
    setTransactions(getTransactions());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSaved = useCallback(() => {
    refresh();
    setEditingTx(null);
    setShowForm(false);
    // Auto-reabrir o form após 300ms
    setTimeout(() => setShowForm(true), 300);
  }, [refresh]);

  const handleEdit = useCallback((tx: Transaction) => {
    setEditingTx(tx);
    setShowForm(true);
    // Scroll pro topo
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingTx(null);
  }, []);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Grana Track</h1>
          <p className="text-xs text-text-secondary">Extrato financeiro</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-primary transition-all duration-200 active:scale-95"
        >
          <span className="material-symbols-outlined text-white text-[24px]">
            {showForm ? "expand_less" : "add"}
          </span>
        </button>
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="rounded-2xl bg-surface-card border border-border-subtle p-4">
          <h2 className="text-sm font-semibold text-text-floral mb-4">
            {editingTx ? "Editar registro" : "Novo registro"}
          </h2>
          <TransactionForm
            editingTransaction={editingTx}
            onSaved={handleSaved}
            onCancelEdit={handleCancelEdit}
          />
        </div>
      )}

      {/* Extrato */}
      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onRefresh={refresh}
      />

      {/* Exportar */}
      {transactions.length > 0 && <BottomActions />}
    </div>
  );
}
