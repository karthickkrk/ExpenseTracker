import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addExpense, deleteExpense, setBaseAmount } from "../store/expenseSlice";
import type { ExpenseFormData } from "../types/expense";

export const useExpenses = () => {
  const dispatch = useAppDispatch();
  const expenses = useAppSelector((s) => s.expenses.expenses);
  const baseAmount = useAppSelector((s) => s.expenses.baseAmount);

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = baseAmount - totalAmount;

  return {
    expenses,
    baseAmount,
    balance,
    totalAmount,
    addExpense: (data: ExpenseFormData) => dispatch(addExpense(data)),
    deleteExpense: (id: string) => dispatch(deleteExpense(id)),
    setBaseAmount: (amount: number) => dispatch(setBaseAmount(amount)),
  };
};
