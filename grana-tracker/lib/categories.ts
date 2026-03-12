export interface Category {
  id: string;
  name: string;
  icon: string; // Material Symbols name
  color: string;
  type: "expense" | "income" | "transfer";
}

export const CATEGORIES: Category[] = [
  // Despesas
  { id: "exp_food", name: "Alimentação", icon: "restaurant", color: "#ef4444", type: "expense" },
  { id: "exp_transport", name: "Transporte", icon: "directions_car", color: "#3b82f6", type: "expense" },
  { id: "exp_housing", name: "Moradia", icon: "home", color: "#8b5cf6", type: "expense" },
  { id: "exp_health", name: "Saúde", icon: "favorite", color: "#22c55e", type: "expense" },
  { id: "exp_leisure", name: "Lazer", icon: "sports_esports", color: "#f59e0b", type: "expense" },
  { id: "exp_education", name: "Educação", icon: "school", color: "#06b6d4", type: "expense" },
  { id: "exp_shopping", name: "Compras", icon: "shopping_bag", color: "#ec4899", type: "expense" },
  { id: "exp_subscriptions", name: "Assinaturas", icon: "subscriptions", color: "#6366f1", type: "expense" },
  { id: "exp_pets", name: "Pets", icon: "pets", color: "#a855f7", type: "expense" },
  { id: "exp_personal", name: "Pessoal", icon: "person", color: "#14b8a6", type: "expense" },
  { id: "exp_gifts", name: "Presentes", icon: "redeem", color: "#f97316", type: "expense" },
  { id: "exp_other", name: "Outros", icon: "more_horiz", color: "#64748b", type: "expense" },

  // Receitas
  { id: "inc_salary", name: "Salário", icon: "payments", color: "#22c55e", type: "income" },
  { id: "inc_freelance", name: "Freelance", icon: "work", color: "#3b82f6", type: "income" },
  { id: "inc_investment", name: "Investimentos", icon: "trending_up", color: "#8b5cf6", type: "income" },
  { id: "inc_other", name: "Outros", icon: "more_horiz", color: "#64748b", type: "income" },

  // Transferência
  { id: "transfer", name: "Transferência", icon: "swap_horiz", color: "#64748b", type: "transfer" },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCategoriesByType(type: Category["type"]): Category[] {
  return CATEGORIES.filter((c) => c.type === type);
}
