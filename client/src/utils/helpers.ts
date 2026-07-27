export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);

export const formatDate = (dateStr: string): string =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const generateId = (): string => crypto.randomUUID();

export const isSameDay = (a: string, b: string) => a === b;

export const getWeekKey = (dateStr: string): string => {
  const d = new Date(dateStr);
  const day = d.getDay();
  const monday = new Date(d);
  monday.setDate(d.getDate() - ((day + 6) % 7));
  return monday.toISOString().split("T")[0];
};

export const getMonthKey = (dateStr: string): string => dateStr.slice(0, 7);

export const getYearKey = (dateStr: string): string => dateStr.slice(0, 4);

export const formatMonthLabel = (key: string): string => {
  const [year, month] = key.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

export const formatWeekLabel = (mondayStr: string): string => {
  const monday = new Date(mondayStr);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  return `${fmt(monday)} – ${fmt(sunday)}`;
};

export const groupBy = <T>(items: T[], keyFn: (item: T) => string): Record<string, T[]> =>
  items.reduce<Record<string, T[]>>((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});

export const exportCSV = (expenses: import("../types/expense").Expense[], filename: string) => {
  const header = ["Date", "Title", "Category", "Amount (INR)"];
  const rows = expenses.map((e) => [e.date, e.title, e.category, e.amount.toFixed(2)]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportPDF = async (
  expenses: import("../types/expense").Expense[],
  filename: string,
) => {
  const { default: jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text("Expense Report", 14, 15);
  autoTable(doc, {
    startY: 22,
    head: [["Date", "Title", "Category", "Amount (INR)"]],
    body: expenses.map((e) => [e.date, e.title, e.category, e.amount.toFixed(2)]),
    styles: { fontSize: 10 },
    headStyles: { fillColor: [99, 102, 241] },
  });
  doc.save(`${filename}.pdf`);
};
