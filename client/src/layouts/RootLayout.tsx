import { NavLink, Outlet, useNavigate } from "react-router";
import { useUser, useClerk } from "@clerk/react";

const navLinks = [
  { to: "/", label: "📊 Dashboard" },
  { to: "/reports", label: "📈 Reports" },
];

export const RootLayout = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  return (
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
            <div className="ml-3 flex items-center gap-2 border-l border-gray-100 pl-3">
              {user?.imageUrl && (
                <img
                  src={user.imageUrl}
                  alt={user.fullName ?? ""}
                  className="w-7 h-7 rounded-full object-cover"
                />
              )}
              <div className="hidden sm:flex flex-col items-start">
                <span className="text-xs font-medium text-gray-700 truncate max-w-40">
                  {user?.fullName}
                </span>
                <span className="text-xs text-gray-400 truncate max-w-42">
                  {user?.primaryEmailAddress?.emailAddress}
                </span>
              </div>
              <button
                onClick={() => signOut(() => navigate("/sign-in", { replace: true }))}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </div>
    </div>
  );
};
