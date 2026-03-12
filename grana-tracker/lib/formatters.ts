/**
 * Formata centavos para moeda brasileira
 * Ex: 4590 → "R$ 45,90"
 */
export function formatCurrency(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(centavos / 100);
}

/**
 * Formata data YYYY-MM-DD para formato brasileiro
 * Ex: "2026-03-12" → "12/03/2026"
 */
export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

/**
 * Retorna data de hoje no formato YYYY-MM-DD
 */
export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Retorna label do mês/ano
 * Ex: (2026, 2) → "Março 2026"
 */
export function monthLabel(year: number, month: number): string {
  const date = new Date(year, month, 1);
  return date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}
