import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks";

type NavItem = { to: string; label: string };
type NavSection = { title?: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    title: "Overview",
    items: [{ to: "/dashboard", label: "Dashboard" }],
  },
  {
    title: "Master Data",
    items: [
      { to: "/dashboard/items", label: "Items" },
      { to: "/dashboard/categories", label: "Kategori" },
      { to: "/dashboard/brands", label: "Brand" },
      { to: "/dashboard/bundles", label: "Bundles" },
    ],
  },
  {
    title: "Transaksi",
    items: [
      { to: "/dashboard/rentals", label: "Rentals" },
      { to: "/dashboard/reservations", label: "Reservasi" },
      { to: "/dashboard/payments", label: "Payments" },
      { to: "/dashboard/coupons", label: "Coupons" },
    ],
  },
  {
    title: "Keuangan & Stok",
    items: [
      { to: "/dashboard/bank-accounts", label: "Bank" },
      { to: "/dashboard/inventory-movements", label: "Inventory" },
    ],
  },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen flex bg-base-200 text-base-content">
      <aside className="w-64 border-r border-base-300 bg-base-100 flex flex-col shadow-lg">
        <div className="p-6 border-b border-base-300 space-y-2">
          <Link to="/" className="text-xl font-bold flex items-center gap-2">
            CampHub Admin
          </Link>
          {user && (
            <div className="text-xs text-base-content/70 bg-base-200 p-2 rounded">
              <p className="font-semibold">{user.name}</p>
              <p>{user.email}</p>
            </div>
          )}
        </div>
        <nav className="flex-1 p-3 space-y-4">
          {navSections.map((section) => (
            <div key={section.title ?? "root"} className="space-y-2">
              {section.title && (
                <p className="text-xs font-semibold text-base-content/60 px-4 uppercase tracking-wide">
                  {section.title}
                </p>
              )}
              <div className="space-y-2">
                {section.items.map((item) => (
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
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-base-300 space-y-2">
          <Link to="/" className="btn btn-outline btn-sm w-full">
            Ke Beranda
          </Link>
          <button onClick={logout} className="btn btn-error btn-sm w-full">
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
