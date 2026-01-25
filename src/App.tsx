import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { APITester } from "./APITester";
import { loadToken, saveToken } from "./api";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ProtectedRoute } from "./components/Admin/ProtectedRoute";
import { getApiBaseUrl } from "./lib/env";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Rental from "./pages/Rental";
import Laundry from "./pages/Laundry";
import Store from "./pages/Store";
import Articles from "./pages/Articles";
import Contact from "./pages/Contact";
import Login from "./pages/Auth/Login";
import RentalsList from "./pages/Rentals/List";
import RentalDetail from "./pages/Rentals/Detail";
import Produk from "./pages/Produk";
import { AdminDashboard } from "./pages/Admin/Dashboard";
import { AdminItemsPage } from "./pages/Admin/ItemsPage";
import { AdminRentalsPage } from "./pages/Admin/RentalsPage";
import { AdminPaymentsPage } from "./pages/Admin/PaymentsPage";
import { AdminCategoriesPage } from "./pages/Admin/CategoriesPage";
import { AdminReservationsPage } from "./pages/Admin/ReservationsPage";
import { AdminBrandsPage } from "./pages/Admin/BrandsPage";
import AdminBundlesPage from "./pages/Admin/BundlesPage";
import AdminBankAccountsPage from "./pages/Admin/BankAccountsPage";
import AdminInventoryMovementsPage from "./pages/Admin/InventoryMovementsPage";
import AdminCouponsPage from "./pages/Admin/CouponsPage";
import "./index.css";

function AppShell() {
  const location = useLocation();
  const [token, setToken] = useState<string | null>(loadToken());

  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    // Keep local storage in sync with in-memory auth state
    saveToken(token);
  }, [token]);

  const onLogout = () => {
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-base-100 text-base-content flex flex-col">
      {!isDashboard && <Header />}

      {!isDashboard && (
        <nav className="sticky top-16 z-40 bg-base-100 border-y border-black">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 sm:gap-4 overflow-x-auto">
            <Link to="/" className="btn btn-ghost rounded-none text-sm whitespace-nowrap">
              Home
            </Link>
            <Link to="/produk" className="btn btn-ghost rounded-none text-sm whitespace-nowrap">
              Produk
            </Link>
            <Link to="/laundry" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden sm:flex">
              Laundry
            </Link>
            <Link to="/articles" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden md:flex">
              Artikel
            </Link>
            <Link to="/contact" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden md:flex">
              Kontak
            </Link>
            <Link to="/catalog" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden md:flex">
              Katalog
            </Link>
            {!token ? (
              <Link to="/login" className="btn bg-black text-white hover:bg-gray-800 rounded-none ml-auto text-sm whitespace-nowrap">
                Login
              </Link>
            ) : (
              <button onClick={onLogout} className="btn bg-black text-white hover:bg-gray-800 rounded-none ml-auto text-sm">
                Logout
              </button>
            )}
          </div>
        </nav>
      )}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/produk" element={<Produk />} />
          <Route path="/rental" element={<Rental />} />
          <Route path="/laundry" element={<Laundry />} />
          <Route path="/store" element={<Store />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/catalog" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/rentals" element={<RentalsList />} />
          <Route path="/rentals/:uuid" element={<RentalDetail />} />

          {/* Dashboard routes (no navbar/footer) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/items"
            element={
              <ProtectedRoute>
                <AdminItemsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/rentals"
            element={
              <ProtectedRoute>
                <AdminRentalsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/payments"
            element={
              <ProtectedRoute>
                <AdminPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/categories"
            element={
              <ProtectedRoute>
                <AdminCategoriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/brands"
            element={
              <ProtectedRoute>
                <AdminBrandsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/reservations"
            element={
              <ProtectedRoute>
                <AdminReservationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/bundles"
            element={
              <ProtectedRoute>
                <AdminBundlesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/bank-accounts"
            element={
              <ProtectedRoute>
                <AdminBankAccountsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/inventory-movements"
            element={
              <ProtectedRoute>
                <AdminInventoryMovementsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/coupons"
            element={
              <ProtectedRoute>
                <AdminCouponsPage />
              </ProtectedRoute>
            }
          />

          {/* Legacy /admin redirect to /dashboard */}
          <Route path="/admin/*" element={<Navigate to="/dashboard" replace />} />

          <Route
            path="/debug"
            element={
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-2 text-gray-900">API Tester</h2>
                  <p className="text-gray-600 mb-4">For quick endpoint checks and debugging.</p>
                  <APITester />
                </div>
              </section>
            }
          />
        </Routes>
      </main>

      {!isDashboard && (
        <footer className="bg-base-100 border-t border-base-300 py-4 mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm text-base-content/70">
            <Footer />
          </div>
        </footer>
      )}
    </div>
  );
}

export function App() {
  // Ensure environment config is evaluated once app mounts
  useEffect(() => {
    getApiBaseUrl();
  }, []);

  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
