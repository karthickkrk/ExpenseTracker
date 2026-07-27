import { useExpenses } from "../hooks/useExpenses";
import { Reports } from "../components/Reports";

export const ReportsPage = () => {
  const { expenses } = useExpenses();

  return (
    <div className="max-w-4xl mx-auto">
      <Reports expenses={expenses} />
    </div>
  );
};
