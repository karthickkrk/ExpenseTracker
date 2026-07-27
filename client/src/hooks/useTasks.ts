import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "../services/taskApi";
import type { TaskStatus } from "../types/expense";

const QUERY_KEY = ["tasks"];

export const useTasks = () => {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: taskApi.getAll,
  });

  const doneTasks = tasks.filter((t) => t.status === "done");
  const plannedTotal = tasks.reduce((s, t) => s + Number(t.amount), 0);
  const doneTotal = doneTasks.reduce((s, t) => s + Number(t.amount), 0);

  const createMutation = useMutation({
    mutationFn: ({ title, amount }: { title: string; amount: number }) =>
      taskApi.create(title, amount),
    onSuccess: invalidate,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) =>
      taskApi.updateStatus(id, status),
    onSuccess: invalidate,
  });

  const amountMutation = useMutation({
    mutationFn: ({ id, amount }: { id: string; amount: number }) =>
      taskApi.updateAmount(id, amount),
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: taskApi.delete,
    onSuccess: invalidate,
  });

  return {
    tasks,
    isLoading,
    plannedTotal,
    doneTotal,
    createTask: (title: string, amount: number) => createMutation.mutate({ title, amount }),
    updateStatus: (id: string, status: TaskStatus) => statusMutation.mutate({ id, status }),
    updateTaskAmount: (id: string, amount: number) => amountMutation.mutate({ id, amount }),
    deleteTask: (id: string) => deleteMutation.mutate(id),
  };
};
