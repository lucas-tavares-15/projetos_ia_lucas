const STORAGE_KEYS = {
  TRANSACTIONS: "grana_transactions",
  BANKS: "grana_banks",
} as const;

export interface Transaction {
  id: string;
  bank: string;
  date: string;
  notificationDescription: string;
  manualDescription?: string;
  category: string;
  amount: number; // centavos
  splitPercentage: number; // 0-100, default 0
  partnerAmount: number; // calculado: amount * splitPercentage / 100
  createdAt: string;
}

function generateId(): string {
  return crypto.randomUUID();
}

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Transactions CRUD
export function getTransactions(): Transaction[] {
  return getItem<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
}

export function addTransaction(
  data: Omit<Transaction, "id" | "createdAt" | "partnerAmount">
): Transaction {
  const transactions = getTransactions();
  const newTx: Transaction = {
    ...data,
    id: generateId(),
    partnerAmount: Math.round((data.amount * data.splitPercentage) / 100),
    createdAt: new Date().toISOString(),
  };
  transactions.unshift(newTx);
  setItem(STORAGE_KEYS.TRANSACTIONS, transactions);
  return newTx;
}

export function updateTransaction(
  id: string,
  data: Partial<Omit<Transaction, "id" | "createdAt" | "partnerAmount">>
): Transaction | null {
  const transactions = getTransactions();
  const index = transactions.findIndex((t) => t.id === id);
  if (index === -1) return null;

  const updated = { ...transactions[index], ...data };
  updated.partnerAmount = Math.round(
    (updated.amount * updated.splitPercentage) / 100
  );
  transactions[index] = updated;
  setItem(STORAGE_KEYS.TRANSACTIONS, transactions);
  return updated;
}

export function deleteTransaction(id: string): boolean {
  const transactions = getTransactions();
  const filtered = transactions.filter((t) => t.id !== id);
  if (filtered.length === transactions.length) return false;
  setItem(STORAGE_KEYS.TRANSACTIONS, filtered);
  return true;
}

// Banks (user-added bank names)
export function getBanks(): string[] {
  return getItem<string[]>(STORAGE_KEYS.BANKS, [
    "Nubank",
    "Itaú",
    "Bradesco",
    "Santander",
    "Banco do Brasil",
    "Caixa",
    "Inter",
    "C6 Bank",
    "PicPay",
    "Mercado Pago",
  ]);
}

export function addBank(name: string): void {
  const banks = getBanks();
  if (!banks.includes(name)) {
    banks.push(name);
    setItem(STORAGE_KEYS.BANKS, banks);
  }
}
