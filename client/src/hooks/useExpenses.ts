import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/expenseApi";
import type { ExpenseFormData } from "../types/expense";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setBaseAmount } from "../store/expenseSlice";

const QUERY_KEY = ["expenses"];

export const useExpenses = () => {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const baseAmount = useAppSelector((s) => s.expenses.baseAmount);

  const { data: rawExpenses = [], isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: api.getAll,
  });

  const expenses = rawExpenses.map((e) => ({ ...e, amount: Number(e.amount) }));

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = baseAmount - totalAmount;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  const addMutation = useMutation({ mutationFn: api.create, onSuccess: invalidate });
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ExpenseFormData }) => api.update(id, data),
    onSuccess: invalidate,
  });
  const deleteMutation = useMutation({ mutationFn: api.delete, onSuccess: invalidate });

  return {
    expenses,
    isLoading,
    baseAmount,
    balance,
    totalAmount,
    addExpense: (data: ExpenseFormData) => addMutation.mutate(data),
    updateExpense: (id: string, data: ExpenseFormData) => updateMutation.mutate({ id, data }),
    deleteExpense: (id: string) => deleteMutation.mutate(id),
    setBaseAmount: (amount: number) => dispatch(setBaseAmount(amount)),
  };
};
