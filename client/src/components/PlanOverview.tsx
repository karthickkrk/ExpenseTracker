import { Link } from "react-router";
import { useTasks } from "../hooks/useTasks";
import { formatCurrency } from "../utils/helpers";

export const PlanOverview = () => {
  const { tasks, isLoading, plannedTotal, doneTotal } = useTasks();

  if (isLoading) return null;
  if (tasks.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <span className="text-sm font-semibold text-gray-800">📋 Plan Overview</span>
        <Link to="/plan" className="text-xs font-semibold text-indigo-600 hover:underline">
          View all →
        </Link>
      </div>

      <div className="divide-y divide-gray-50">
        {tasks.slice(0, 5).map((task) => {
          const isDone = task.status === "done";
          return (
            <div key={task.id} className="flex items-center gap-3 px-4 py-2.5">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${isDone ? "bg-emerald-500" : "bg-orange-400"}`}
              />
              <p
                className={`flex-1 text-sm truncate ${isDone ? "line-through text-gray-400" : "text-gray-800"}`}
              >
                {task.title}
              </p>
              <span
                className={`text-sm font-semibold shrink-0 ${isDone ? "text-gray-400 line-through" : "text-indigo-600"}`}
              >
                {formatCurrency(task.amount)}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-lg font-medium shrink-0 ${isDone ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-600"}`}
              >
                {isDone ? "Done" : "Pending"}
              </span>
            </div>
          );
        })}
      </div>

      {tasks.length > 5 && (
        <div className="px-4 py-2 border-t border-gray-100">
          <Link to="/plan" className="text-xs text-gray-400 hover:text-indigo-600 transition">
            +{tasks.length - 5} more tasks
          </Link>
        </div>
      )}

      <div className="grid grid-cols-3 gap-px bg-gray-100 border-t border-gray-100">
        <div className="bg-white px-4 py-3 text-center">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">
            Total Planned
          </p>
          <p className="text-sm font-bold text-indigo-600">{formatCurrency(plannedTotal)}</p>
        </div>
        <div className="bg-white px-4 py-3 text-center">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Done</p>
          <p className="text-sm font-bold text-emerald-600">{formatCurrency(doneTotal)}</p>
        </div>
        <div className="bg-white px-4 py-3 text-center">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Pending</p>
          <p className="text-sm font-bold text-orange-500">
            {formatCurrency(plannedTotal - doneTotal)}
          </p>
        </div>
      </div>
    </div>
  );
};
