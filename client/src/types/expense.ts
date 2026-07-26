export type Category = "Food" | "Transport" | "Shopping" | "Health" | "Entertainment" | "Other";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
}

export interface ExpenseFormData {
  title: string;
  amount: string;
  category: Category;
  date: string;
}
