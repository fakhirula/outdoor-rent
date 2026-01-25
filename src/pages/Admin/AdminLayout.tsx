import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../lib/auth";

const navItems = [
  { to: "/dashboard", label: "📊 Dashboard", icon: "📊" },
  { to: "/dashboard/items", label: "📦 Items", icon: "📦" },
  { to: "/dashboard/categories", label: "🏷️ Kategori", icon: "🏷️" },
  { to: "/dashboard/brands", label: "🔖 Brand", icon: "🔖" },
  { to: "/dashboard/bundles", label: "📦 Bundles", icon: "📦" },
  { to: "/dashboard/rentals", label: "📋 Rentals", icon: "📋" },
  { to: "/dashboard/payments", label: "💳 Payments", icon: "💳" },
  { to: "/dashboard/reservations", label: "📅 Reservasi", icon: "📅" },
  { to: "/dashboard/coupons", label: "🎟️ Coupons", icon: "🎟️" },
  { to: "/dashboard/bank-accounts", label: "🏦 Bank", icon: "🏦" },
  { to: "/dashboard/inventory-movements", label: "📊 Inventory", icon: "📊" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen flex bg-base-200 text-base-content">
      <aside className="w-64 border-r border-base-300 bg-base-100 flex flex-col shadow-lg">
        <div className="p-6 border-b border-base-300 space-y-2">
          <Link to="/" className="text-xl font-bold flex items-center gap-2">
            🏔️ Outdoor Rent
          </Link>
          {user && (
            <div className="text-xs text-base-content/70 bg-base-200 p-2 rounded">
              <p className="font-semibold">{user.name}</p>
              <p>{user.email}</p>
            </div>
          )}
        </div>
        <nav className="flex-1 p-3 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActive 
                    ? "bg-primary text-primary-content shadow-md" 
                    : "bg-base-100 hover:bg-base-200 hover:shadow"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label.replace(/^[^\s]+\s/, '')}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-base-300 space-y-2">
          <Link to="/" className="btn btn-outline btn-sm w-full">
            🏠 Ke Beranda
          </Link>
          <button onClick={logout} className="btn btn-error btn-sm w-full">
            🚪 Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
