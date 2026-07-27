import { NavLink, Outlet } from "react-router";

const navLinks = [
  { to: "/", label: "📊 Dashboard" },
  { to: "/reports", label: "📈 Reports" },
  { to: "/plan", label: "📋 Plan" },
];

export const RootLayout = () => (
  <div className="min-h-screen bg-gray-100">
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💰</span>
          <h1 className="text-xl font-bold text-gray-900">Expense Tracker</h1>
        </div>
        <nav className="flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-500 hover:text-indigo-600 hover:bg-indigo-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <Outlet />
    </div>
  </div>
);
