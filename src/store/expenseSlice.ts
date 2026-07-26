import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Expense, ExpenseFormData } from "../types/expense";
import { generateId } from "../utils/helpers";

const STORAGE_KEY = "expense-tracker-data";
const BUDGET_KEY = "expense-tracker-budget";

interface ExpenseState {
  expenses: Expense[];
  baseAmount: number;
}

const initialState: ExpenseState = {
  expenses: (() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Expense[]) : [];
  })(),
  baseAmount: (() => {
    const stored = localStorage.getItem(BUDGET_KEY);
    return stored ? parseFloat(stored) : 0;
  })(),
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    addExpense(state, action: PayloadAction<ExpenseFormData>) {
      const newExpense: Expense = {
        id: generateId(),
        title: action.payload.title,
        amount: parseFloat(action.payload.amount),
        category: action.payload.category,
        date: action.payload.date,
      };
      state.expenses.unshift(newExpense);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.expenses));
    },
    deleteExpense(state, action: PayloadAction<string>) {
      state.expenses = state.expenses.filter((e) => e.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.expenses));
    },
    setBaseAmount(state, action: PayloadAction<number>) {
      state.baseAmount = action.payload;
      localStorage.setItem(BUDGET_KEY, String(action.payload));
    },
  },
});

export const { addExpense, deleteExpense, setBaseAmount } = expenseSlice.actions;
export default expenseSlice.reducer;
