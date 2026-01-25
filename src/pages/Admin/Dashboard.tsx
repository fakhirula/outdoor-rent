import { AdminLayout } from "./AdminLayout";
import { useAuth } from "../../lib/auth";
import { useEffect, useState } from "react";
import type { Item, Rental, Payment, Category, Reservation, InventoryMovement, Brand } from "../../api";
import { ApiClient, loadToken } from "../../api";
import { getApiBaseUrl } from "../../lib/env";
import { StatsCard } from "../../components/StatsCard";
import { BarChart } from "../../components/Charts/BarChart";
import { Table, type Column } from "../../components/Table";

interface DashboardStats {
  totalItems: number;
  totalRentals: number;
  totalPayments: number;
  activeRentals: number;
  pendingPayments: number;
  revenueTotal: number;
  totalCategories: number;
  totalBrands: number;
  totalReservations: number;
  itemsAvailable: number;
  itemsRented: number;
  revenueThisMonth: number;
  revenueTrend: number;
}

interface RecentActivity {
  id: string;
  type: "rental" | "payment" | "item" | "reservation";
  title: string;
  subtitle: string;
  time: string;
  status?: string;
}

export function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalItems: 0,
    totalRentals: 0,
    totalPayments: 0,
    activeRentals: 0,
    pendingPayments: 0,
    revenueTotal: 0,
    totalCategories: 0,
    totalBrands: 0,
    totalReservations: 0,
    itemsAvailable: 0,
    itemsRented: 0,
    revenueThisMonth: 0,
    revenueTrend: 0,
  });
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentRentals, setRecentRentals] = useState<Rental[]>([]);
  const [topItems, setTopItems] = useState<Array<{ label: string; value: number; color: string }>>([]);
  const [categoryStats, setCategoryStats] = useState<Array<{ label: string; value: number; color: string }>>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const client = new ApiClient(getApiBaseUrl(), loadToken());
        
        // Fetch all data in parallel
        const [itemsRes, rentalsRes, paymentsRes, categoriesRes, brandsRes, reservationsRes] = await Promise.all([
          client.getItems(),
          client.getRentals(),
          client.getPayments(),
          client.getCategories(),
          client.getBrands(),
          client.getReservations().catch(() => ({ success: false, data: [] })),
        ]);

        const items = itemsRes.data || [];
        const rentals = rentalsRes.data || [];
        const payments = paymentsRes.data || [];
        const categories = categoriesRes.data || [];
        const brands = brandsRes.data || [];
        const reservations = reservationsRes.data || [];

        // Calculate stats
        const activeRentals = rentals.filter(r => r.status === "active" || r.status === "ongoing").length;
        const pendingPayments = payments.filter(p => p.status === "pending").length;
        const revenueTotal = payments
          .filter(p => p.status === "paid" || p.status === "confirmed")
          .reduce((sum, p) => sum + p.amount_paid, 0);

        // This month revenue
        const now = new Date();
        const thisMonth = now.getMonth();
        const thisYear = now.getFullYear();
        const revenueThisMonth = rentals
          .filter(r => {
            const rentalDate = new Date(r.rental_date);
            return rentalDate.getMonth() === thisMonth && rentalDate.getFullYear() === thisYear;
          })
          .reduce((sum, r) => sum + r.grand_total, 0);

        // Items stats
        const itemsAvailable = items.filter(i => i.status === "available").length;
        const itemsRented = items.filter(i => i.status === "rented").length;

        setStats({
          totalItems: items.length,
          totalRentals: rentals.length,
          totalPayments: payments.length,
          activeRentals,
          pendingPayments,
          revenueTotal,
          totalCategories: categories.length,
          totalBrands: brands.length,
          totalReservations: reservations.length,
          itemsAvailable,
          itemsRented,
          revenueThisMonth,
          revenueTrend: 12.5, // Mock data
        });

        // Recent rentals for table
        setRecentRentals(rentals.slice(0, 5));

        // Top items by rental count (mock calculation)
        const itemRentals = new Map<string, number>();
        rentals.forEach(rental => {
          rental.rentalItems?.forEach(ri => {
            const itemName = ri.item?.name || `Item #${ri.item_id}`;
            itemRentals.set(itemName, (itemRentals.get(itemName) || 0) + ri.quantity);
          });
        });
        
        const colors = ["bg-blue-500", "bg-green-500", "bg-yellow-500", "bg-purple-500", "bg-pink-500"];
        const topItemsData = Array.from(itemRentals.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([label, value], idx) => ({
            label,
            value,
            color: colors[idx % colors.length],
          }));
        setTopItems(topItemsData);

        // Category stats
        const categoryItemCounts = new Map<string, number>();
        items.forEach(item => {
          const catName = item.category?.name || "Tanpa Kategori";
          categoryItemCounts.set(catName, (categoryItemCounts.get(catName) || 0) + 1);
        });
        
        const categoryStatsData = Array.from(categoryItemCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([label, value], idx) => ({
            label,
            value,
            color: colors[idx % colors.length],
          }));
        setCategoryStats(categoryStatsData);

        // Build recent activities
        const recentActivities: RecentActivity[] = [];
        
        rentals.slice(0, 2).forEach(rental => {
          recentActivities.push({
            id: rental.uuid,
            type: "rental",
            title: `Rental ${rental.rental_code}`,
            subtitle: `Status: ${rental.status}`,
            time: new Date(rental.rental_date).toLocaleDateString("id-ID"),
            status: rental.status,
          });
        });

        payments.slice(0, 2).forEach(payment => {
          recentActivities.push({
            id: payment.uuid,
            type: "payment",
            title: `Payment #${payment.id}`,
            subtitle: `Rp ${payment.amount_paid.toLocaleString("id-ID")}`,
            time: "Recent",
            status: payment.status,
          });
        });

        reservations.slice(0, 1).forEach(reservation => {
          recentActivities.push({
            id: reservation.uuid,
            type: "reservation",
            title: `Reservasi ${reservation.item?.name || 'Item'}`,
            subtitle: `Qty: ${reservation.quantity}`,
            time: new Date(reservation.start_date).toLocaleDateString("id-ID"),
            status: reservation.status,
          });
        });

        setActivities(recentActivities.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const rentalColumns: Column<Rental>[] = [
    {
      key: "rental_code",
      label: "Kode Rental",
      sortable: true,
      render: (row) => (
        <span className="font-mono font-semibold">{row.rental_code}</span>
      ),
    },
    {
      key: "rental_date",
      label: "Tanggal",
      sortable: true,
      render: (row) => new Date(row.rental_date).toLocaleDateString("id-ID"),
    },
    {
      key: "grand_total",
      label: "Total",
      sortable: true,
      render: (row) => `Rp ${row.grand_total.toLocaleString("id-ID")}`,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <span className={`badge badge-sm ${
          row.status === "active" || row.status === "ongoing" 
            ? "badge-success" 
            : row.status === "completed"
            ? "badge-info"
            : row.status === "cancelled"
            ? "badge-error"
            : "badge-warning"
        }`}>
          {row.status}
        </span>
      ),
    },
    {
      key: "payment_status",
      label: "Pembayaran",
      render: (row) => (
        <span className={`badge badge-sm ${
          row.payment_status === "paid" 
            ? "badge-success" 
            : row.payment_status === "partial"
            ? "badge-warning"
            : "badge-ghost"
        }`}>
          {row.payment_status}
        </span>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard Overview</h1>
            <p className="text-base-content/70">Selamat datang kembali! Berikut ringkasan bisnis Anda.</p>
            {user && <p className="text-sm text-base-content/60 mt-2">👤 {user.name} ({user.email})</p>}
          </div>
          <div className="text-right text-sm text-base-content/60">
            <p>{new Date().toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="loading loading-spinner loading-lg"></div>
              <p className="mt-4 text-base-content/70">Memuat data dashboard...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                label="Total Items"
                value={stats.totalItems}
                icon="📦"
                color="bg-gradient-to-br from-blue-500 to-blue-600"
              />
              <StatsCard
                label="Active Rentals"
                value={stats.activeRentals}
                icon="🔄"
                color="bg-gradient-to-br from-green-500 to-green-600"
              />
              <StatsCard
                label="Total Revenue"
                value={`Rp ${(stats.revenueTotal / 1000000).toFixed(1)}M`}
                icon="💰"
                color="bg-gradient-to-br from-emerald-500 to-emerald-600"
                trend={{ value: stats.revenueTrend, isPositive: true }}
              />
              <StatsCard
                label="Pending Payments"
                value={stats.pendingPayments}
                icon="⏳"
                color="bg-gradient-to-br from-orange-500 to-orange-600"
              />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card bg-base-100 shadow border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-base-content/60">Total Rentals</p>
                      <p className="text-2xl font-bold">{stats.totalRentals}</p>
                    </div>
                    <span className="text-2xl">📋</span>
                  </div>
                </div>
              </div>
              <div className="card bg-base-100 shadow border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-base-content/60">Kategori</p>
                      <p className="text-2xl font-bold">{stats.totalCategories}</p>
                    </div>
                    <span className="text-2xl">🏷️</span>
                  </div>
                </div>
              </div>
              <div className="card bg-base-100 shadow border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-base-content/60">Brand</p>
                      <p className="text-2xl font-bold">{stats.totalBrands}</p>
                    </div>
                    <span className="text-2xl">🔖</span>
                  </div>
                </div>
              </div>
              <div className="card bg-base-100 shadow border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-base-content/60">Reservasi</p>
                      <p className="text-2xl font-bold">{stats.totalReservations}</p>
                    </div>
                    <span className="text-2xl">📅</span>
                  </div>
                </div>
              </div>
              <div className="card bg-base-100 shadow border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-base-content/60">Items Tersedia</p>
                      <p className="text-2xl font-bold">{stats.itemsAvailable}</p>
                    </div>
                    <span className="text-2xl">✅</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {topItems.length > 0 && (
                <BarChart
                  title="🔥 Top Items Paling Sering Dirental"
                  data={topItems}
                />
              )}
              {categoryStats.length > 0 && (
                <BarChart
                  title="📊 Distribusi Items per Kategori"
                  data={categoryStats}
                />
              )}
            </div>

            {/* Recent Rentals Table */}
            {recentRentals.length > 0 && (
              <div className="card bg-base-100 shadow-lg border border-base-300">
                <div className="card-body">
                  <h2 className="card-title text-xl mb-4">📋 Rental Terbaru</h2>
                  <Table
                    data={recentRentals}
                    columns={rentalColumns}
                    keyExtractor={(row) => row.uuid}
                    onRowClick={(row) => window.location.href = `/dashboard/rentals`}
                    emptyMessage="Belum ada rental"
                  />
                </div>
              </div>
            )}

            {/* Recent Rentals Table */}
            {recentRentals.length > 0 && (
              <div className="card bg-base-100 shadow-lg border border-base-300">
                <div className="card-body">
                  <h2 className="card-title text-xl mb-4">📋 Rental Terbaru</h2>
                  <Table
                    data={recentRentals}
                    columns={rentalColumns}
                    keyExtractor={(row) => row.uuid}
                    onRowClick={(row) => window.location.href = `/dashboard/rentals`}
                    emptyMessage="Belum ada rental"
                  />
                </div>
              </div>
            )}

            {/* Recent Activities & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <div className="card bg-base-100 shadow-lg border border-base-300">
                <div className="card-body">
                  <h2 className="card-title text-xl mb-4">⚡ Aktivitas Terbaru</h2>
                  {activities.length > 0 ? (
                    <div className="space-y-3">
                      {activities.map((activity) => (
                        <div
                          key={activity.id}
                          className="flex items-center justify-between p-4 rounded-lg border border-base-300 hover:bg-base-200 transition-all hover:shadow-md cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                              activity.type === "rental" ? "bg-green-100 text-green-700" :
                              activity.type === "payment" ? "bg-purple-100 text-purple-700" :
                              activity.type === "reservation" ? "bg-yellow-100 text-yellow-700" :
                              "bg-blue-100 text-blue-700"
                            }`}>
                              {activity.type === "rental" ? "📋" : activity.type === "payment" ? "💳" : activity.type === "reservation" ? "📅" : "📦"}
                            </div>
                            <div>
                              <p className="font-semibold text-base">{activity.title}</p>
                              <p className="text-sm text-base-content/70">{activity.subtitle}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-base-content/60 mb-1">{activity.time}</p>
                            {activity.status && (
                              <span className={`badge badge-sm ${
                                activity.status === "active" || activity.status === "paid" || activity.status === "confirmed" 
                                  ? "badge-success" 
                                  : activity.status === "pending" 
                                  ? "badge-warning" 
                                  : "badge-ghost"
                              }`}>
                                {activity.status}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-base-content/50">
                      <p>Belum ada aktivitas terbaru</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card bg-base-100 shadow-lg border border-base-300">
                <div className="card-body">
                  <h2 className="card-title text-xl mb-4">🚀 Aksi Cepat</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      className="btn btn-lg btn-outline border-2 hover:bg-blue-500 hover:text-white hover:border-blue-500 flex-col h-auto py-4"
                      onClick={() => window.location.href = "/dashboard/items"}
                    >
                      <span className="text-3xl mb-1">📦</span>
                      <span>Kelola Items</span>
                    </button>
                    <button 
                      className="btn btn-lg btn-outline border-2 hover:bg-green-500 hover:text-white hover:border-green-500 flex-col h-auto py-4"
                      onClick={() => window.location.href = "/dashboard/rentals"}
                    >
                      <span className="text-3xl mb-1">📋</span>
                      <span>Lihat Rentals</span>
                    </button>
                    <button 
                      className="btn btn-lg btn-outline border-2 hover:bg-purple-500 hover:text-white hover:border-purple-500 flex-col h-auto py-4"
                      onClick={() => window.location.href = "/dashboard/payments"}
                    >
                      <span className="text-3xl mb-1">💳</span>
                      <span>Payments</span>
                    </button>
                    <button 
                      className="btn btn-lg btn-outline border-2 hover:bg-orange-500 hover:text-white hover:border-orange-500 flex-col h-auto py-4"
                      onClick={() => window.location.href = "/"}
                    >
                      <span className="text-3xl mb-1">🏠</span>
                      <span>Ke Beranda</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
