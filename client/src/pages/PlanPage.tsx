import React, { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { useExpenses } from "../hooks/useExpenses";
import { formatCurrency } from "../utils/helpers";
import type { Task } from "../types/expense";

export const PlanPage = () => {
  const {
    tasks,
    isLoading,
    plannedTotal,
    doneTotal,
    createTask,
    updateStatus,
    updateTaskAmount,
    deleteTask,
  } = useTasks();
  const { baseAmount, totalAmount } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  // Balance = Budget - Expenses - Done tasks
  const effectiveBalance = baseAmount - totalAmount - doneTotal;
  const yetToDoneTotal = plannedTotal - doneTotal;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    createTask(title.trim(), amt);
    setTitle("");
    setAmount("");
  };

  const doneTasks = tasks.filter((t) => t.status === "done");
  const pendingTasks = tasks.filter((t) => t.status === "yet-to-done");

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <h2 className="text-lg font-semibold text-gray-900">📋 Plan Checklist</h2>

      {/* Budget Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Budget</p>
          <p className="text-base font-bold text-indigo-600">{formatCurrency(baseAmount)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Spent</p>
          <p className="text-base font-bold text-rose-500">{formatCurrency(totalAmount)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Tasks Done</p>
          <p className="text-base font-bold text-orange-500">{formatCurrency(doneTotal)}</p>
        </div>
        <div
          className={`rounded-2xl p-4 shadow-sm text-center ${effectiveBalance < 0 ? "bg-red-50" : "bg-emerald-50"}`}
        >
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Remaining</p>
          <p
            className={`text-base font-bold ${effectiveBalance < 0 ? "text-red-500" : "text-emerald-600"}`}
          >
            {formatCurrency(effectiveBalance)}
          </p>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <p className="text-sm font-semibold text-gray-700">Add New Task</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (e.g. Buy groceries)"
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (₹)"
            min="0"
            className="w-full sm:w-36 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition cursor-pointer whitespace-nowrap"
          >
            + Add Task
          </button>
        </div>
        {error && <p className="text-sm text-red-500">⚠️ {error}</p>}
      </form>

      {isLoading ? (
        <p className="text-center text-gray-400 text-sm py-10">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="text-center text-gray-400 bg-white rounded-2xl py-10 shadow-sm text-sm">
          No tasks yet. Add your first plan above.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Yet to Done */}
          {pendingTasks.length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-700">🕐 Yet to Done</p>
                <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-1 rounded-lg">
                  {formatCurrency(yetToDoneTotal)}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {pendingTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggle={() => updateStatus(task.id, "done")}
                    onDelete={() => deleteTask(task.id)}
                    onUpdateAmount={(amt) => updateTaskAmount(task.id, amt)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Done */}
          {doneTasks.length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-700">✅ Done</p>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  {formatCurrency(doneTotal)}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {doneTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggle={() => updateStatus(task.id, "yet-to-done")}
                    onDelete={() => deleteTask(task.id)}
                    onUpdateAmount={(amt) => updateTaskAmount(task.id, amt)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const TaskRow = ({
  task,
  onToggle,
  onDelete,
  onUpdateAmount,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onUpdateAmount: (amount: number) => void;
}) => {
  const isDone = task.status === "done";
  const [editing, setEditing] = useState(false);
  const [amountInput, setAmountInput] = useState(String(task.amount));

  const handleAmountSave = () => {
    const val = parseFloat(amountInput);
    if (!isNaN(val) && val > 0) onUpdateAmount(val);
    else setAmountInput(String(task.amount));
    setEditing(false);
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl border transition ${isDone ? "bg-gray-50 border-gray-100" : "bg-white border-gray-100"}`}
    >
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition cursor-pointer ${
          isDone ? "bg-emerald-500 border-emerald-500" : "border-gray-300 hover:border-indigo-400"
        }`}
      >
        {isDone && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${isDone ? "line-through text-gray-400" : "text-gray-800"}`}
        >
          {task.title}
        </p>
      </div>

      {/* Editable Amount */}
      {editing ? (
        <div className="flex items-center gap-1 shrink-0">
          <input
            type="number"
            value={amountInput}
            min="0"
            autoFocus
            onChange={(e) => setAmountInput(e.target.value)}
            onBlur={handleAmountSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAmountSave();
              if (e.key === "Escape") {
                setAmountInput(String(task.amount));
                setEditing(false);
              }
            }}
            className="w-24 px-2 py-1 text-sm border border-indigo-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      ) : (
        <button
          onClick={() => !isDone && setEditing(true)}
          className={`text-sm font-semibold shrink-0 ${
            isDone
              ? "text-gray-400 line-through cursor-default"
              : "text-indigo-600 hover:text-indigo-800 cursor-pointer"
          }`}
          title={isDone ? undefined : "Click to edit amount"}
        >
          {formatCurrency(task.amount)}
        </button>
      )}

      {/* Status badge */}
      <span
        className={`text-xs px-2 py-0.5 rounded-lg font-medium shrink-0 ${
          isDone ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-600"
        }`}
      >
        {isDone ? "Done" : "Yet to done"}
      </span>

      {/* Delete */}
      <button
        onClick={onDelete}
        className="text-gray-300 hover:text-red-400 transition cursor-pointer shrink-0"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};
