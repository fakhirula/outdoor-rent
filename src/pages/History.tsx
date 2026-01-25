import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { Rental, Payment } from "../api/client";
import { formatPrice } from "../lib/utils";

type TabKey = "pemesanan" | "rental" | "pembayaran" | "aktivitas";

interface ActivityLog {
  id: number;
  type: "rental_created" | "rental_confirmed" | "payment_submitted" | "payment_confirmed" | "rental_returned";
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  color: string;
  details: {
    rental_code?: string;
    payment_method?: string;
    amount?: number;
    status?: string;
  };
}

export default function History() {
  const { user, token, client } = useAuth();
  const navigate = useNavigate();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>("pemesanan");
  const [selectedItem, setSelectedItem] = useState<Rental | Payment | ActivityLog | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const isLoggedIn = !!token;

  // Get orders (unpaid rentals)
  const orders = useMemo(() => {
    if (!user) return [];
    return rentals
      .filter((r) => r.user_id === user.id && r.status === "unpaid")
      .sort((a, b) => (new Date(b.created_at || "").getTime() || 0) - (new Date(a.created_at || "").getTime() || 0));
  }, [rentals, user]);

  // Get active rentals
  const activeRentals = useMemo(() => {
    if (!user) return [];
    return rentals
      .filter(
        (r) =>
          r.user_id === user.id &&
          ["confirmed", "ongoing", "late"].includes(r.status)
      )
      .sort((a, b) => (new Date(b.rental_date).getTime() || 0) - (new Date(a.rental_date).getTime() || 0));
  }, [rentals, user]);

  // Get completed rentals
  const completedRentals = useMemo(() => {
    if (!user) return [];
    return rentals
      .filter(
        (r) =>
          r.user_id === user.id &&
          ["returned", "completed", "cancelled"].includes(r.status)
      )
      .sort((a, b) => (new Date(b.return_due_date).getTime() || 0) - (new Date(a.return_due_date).getTime() || 0));
  }, [rentals, user]);

  // Combine all rentals for rental tab
  const allRentals = useMemo(() => {
    return [...activeRentals, ...completedRentals];
  }, [activeRentals, completedRentals]);

  // Get user payments
  const userPayments = useMemo(() => {
    if (!user) return [];
    return payments
      .filter((p) => !!p.id)
      .sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
  }, [payments, user]);

  // Generate activity log
  const activityLog = useMemo((): ActivityLog[] => {
    const activities: ActivityLog[] = [];

    // Add rental activities
    rentals
      .filter((r) => r.user_id === user?.id)
      .forEach((r) => {
        if (r.status === "unpaid") {
          activities.push({
            id: r.id,
            type: "rental_created",
            title: `Pesanan dibuat`,
            description: `Pesanan ${r.rental_code} untuk periode ${r.rental_date} hingga ${r.return_due_date}`,
            timestamp: r.created_at || new Date().toISOString(),
            icon: "📋",
            color: "badge-info",
            details: {
              rental_code: r.rental_code,
              status: r.status,
              amount: r.grand_total,
            },
          });
        } else if (r.status === "confirmed") {
          activities.push({
            id: r.id,
            type: "rental_confirmed",
            title: `Pesanan dikonfirmasi`,
            description: `Pesanan ${r.rental_code} telah dikonfirmasi dan siap diambil`,
            timestamp: r.updated_at || new Date().toISOString(),
            icon: "✅",
            color: "badge-success",
            details: {
              rental_code: r.rental_code,
              status: r.status,
            },
          });
        } else if (["returned", "completed"].includes(r.status)) {
          activities.push({
            id: r.id,
            type: "rental_returned",
            title: `Rental selesai`,
            description: `Pesanan ${r.rental_code} telah dikembalikan pada ${r.return_actual_date || r.return_due_date}`,
            timestamp: r.updated_at || new Date().toISOString(),
            icon: "🏁",
            color: "badge-success",
            details: {
              rental_code: r.rental_code,
              status: r.status,
            },
          });
        }
      });

    // Add payment activities
    payments.forEach((p) => {
      if (p.status === "pending") {
        activities.push({
          id: p.id!,
          type: "payment_submitted",
          title: `Pembayaran dikirim`,
          description: `Pembayaran ${formatPrice(p.amount_paid || 0)} via ${p.method}`,
          timestamp: p.created_at || new Date().toISOString(),
          icon: "💳",
          color: "badge-warning",
          details: {
            payment_method: p.method,
            amount: p.amount_paid,
            status: p.status,
          },
        });
      } else if (p.status === "confirmed") {
        activities.push({
          id: p.id!,
          type: "payment_confirmed",
          title: `Pembayaran dikonfirmasi`,
          description: `Pembayaran ${formatPrice(p.amount_paid || 0)} telah dikonfirmasi`,
          timestamp: p.paid_at || p.updated_at || new Date().toISOString(),
          icon: "✅",
          color: "badge-success",
          details: {
            payment_method: p.method,
            amount: p.amount_paid,
            status: p.status,
          },
        });
      }
    });

    return activities.sort(
      (a, b) =>
        (new Date(b.timestamp).getTime() || 0) -
        (new Date(a.timestamp).getTime() || 0)
    );
  }, [rentals, payments, user?.id]);

  // Get data for current tab with filter and search
  const getTabData = () => {
    let data: any[] = [];

    switch (tab) {
      case "pemesanan":
        data = orders;
        if (filterStatus !== "all") {
          data = data.filter((o) => o.status === filterStatus);
        }
        break;
      case "rental":
        data = allRentals;
        if (filterStatus !== "all") {
          data = data.filter((r) => r.status === filterStatus);
        }
        break;
      case "pembayaran":
        data = userPayments;
        if (filterStatus !== "all") {
          data = data.filter((p) => p.status === filterStatus);
        }
        break;
      case "aktivitas":
        data = activityLog;
        break;
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      data = data.filter((item) => {
        if ("rental_code" in item) return item.rental_code.toLowerCase().includes(query);
        if ("method" in item) return item.method.toLowerCase().includes(query);
        if ("title" in item) return item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        return false;
      });
    }

    return data;
  };

  const tabData = getTabData();
  const paginatedData = tabData.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(tabData.length / pageSize));

  // Summary stats
  const stats = useMemo(() => {
    return {
      totalOrders: orders.length,
      pendingPayments: payments.filter((p) => p.status === "pending").length,
      activeRentals: activeRentals.length,
      completedRentals: completedRentals.length,
      totalSpent: payments
        .filter((p) => p.status === "confirmed")
        .reduce((sum, p) => sum + (p.amount_paid || 0), 0),
    };
  }, [orders, payments, activeRentals, completedRentals]);

  useEffect(() => {
    if (!isLoggedIn) return;
    setLoading(true);
    Promise.all([client.getRentals(), client.getPayments()])
      .then(([rentalRes, paymentRes]) => {
        setRentals(rentalRes.data ?? []);
        setPayments(paymentRes.data ?? []);
      })
      .catch((err) => {
        console.error(err);
        setError("Gagal memuat riwayat. Coba lagi.");
      })
      .finally(() => setLoading(false));
  }, [client, isLoggedIn]);

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  const handleTabChange = (newTab: TabKey) => {
    setTab(newTab);
    setPage(1);
    setSearchQuery("");
    setFilterStatus("all");
  };

  const getStatusBadgeColor = (status: string) => {
    const statusColors: Record<string, string> = {
      unpaid: "badge-warning",
      pending: "badge-warning",
      confirmed: "badge-success",
      ongoing: "badge-info",
      returned: "badge-success",
      completed: "badge-success",
      cancelled: "badge-error",
      late: "badge-error",
      rejected: "badge-error",
    };
    return statusColors[status] || "badge-ghost";
  };

  return (
    <div className="bg-base-100 min-h-screen">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-content">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Riwayat Aktivitas</h1>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm opacity-90">Pesanan Aktif</p>
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm opacity-90">Pembayaran Pending</p>
              <p className="text-2xl font-bold">{stats.pendingPayments}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm opacity-90">Rental Aktif</p>
              <p className="text-2xl font-bold">{stats.activeRentals}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm opacity-90">Selesai</p>
              <p className="text-2xl font-bold">{stats.completedRentals}</p>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm opacity-90">Total Dikeluarkan</p>
              <p className="text-2xl font-bold">{formatPrice(stats.totalSpent)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Tabs */}
        <div className="tabs tabs-bordered mb-6 overflow-x-auto">
          <button
            className={`tab tab-lg ${tab === "pemesanan" ? "tab-active" : ""}`}
            onClick={() => handleTabChange("pemesanan")}
          >
            📋 Pesanan ({orders.length})
          </button>
          <button
            className={`tab tab-lg ${tab === "rental" ? "tab-active" : ""}`}
            onClick={() => handleTabChange("rental")}
          >
            🏪 Sewa ({allRentals.length})
          </button>
          <button
            className={`tab tab-lg ${tab === "pembayaran" ? "tab-active" : ""}`}
            onClick={() => handleTabChange("pembayaran")}
          >
            💳 Pembayaran ({userPayments.length})
          </button>
          <button
            className={`tab tab-lg ${tab === "aktivitas" ? "tab-active" : ""}`}
            onClick={() => handleTabChange("aktivitas")}
          >
            📊 Aktivitas ({activityLog.length})
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-3 mb-6 flex-col md:flex-row">
          <input
            type="text"
            placeholder={
              tab === "aktivitas"
                ? "Cari aktivitas..."
                : tab === "pemesanan" || tab === "rental"
                ? "Cari kode pesanan..."
                : "Cari metode pembayaran..."
            }
            className="input input-bordered flex-1"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
          {tab !== "aktivitas" && (
            <select
              className="select select-bordered"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Semua Status</option>
              {tab === "pemesanan" && <option value="unpaid">Belum Bayar</option>}
              {tab === "rental" && (
                <>
                  <option value="confirmed">Dikonfirmasi</option>
                  <option value="ongoing">Sedang Berjalan</option>
                  <option value="late">Telat</option>
                  <option value="returned">Dikembalikan</option>
                  <option value="completed">Selesai</option>
                  <option value="cancelled">Dibatalkan</option>
                </>
              )}
              {tab === "pembayaran" && (
                <>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Dikonfirmasi</option>
                  <option value="rejected">Ditolak</option>
                </>
              )}
            </select>
          )}
        </div>

        {/* Content */}
        {loading && (
          <div className="alert alert-info">
            <span>Memuat riwayat...</span>
          </div>
        )}
        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Tab Content */}
            {tab === "pemesanan" && (
              <div className="space-y-4">
                {paginatedData.length === 0 ? (
                  <div className="alert alert-info">
                    <span>Tidak ada pesanan.</span>
                  </div>
                ) : (
                  paginatedData.map((order: Rental) => (
                    <div
                      key={order.id}
                      className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{order.rental_code}</h3>
                            <p className="text-sm text-base-content/60">
                              {order.rental_date} hingga {order.return_due_date}
                            </p>
                            <p className="text-sm text-base-content/70 mt-1">
                              {order.rentalItems?.length || 0} item · Diskon: {formatPrice(order.discount_total || 0)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">{formatPrice(order.grand_total || 0)}</p>
                            <span className={`badge badge-sm ${getStatusBadgeColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 justify-end mt-4">
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => navigate(`/payment/${order.uuid}`)}
                          >
                            💳 Bayar Sekarang
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "rental" && (
              <div className="space-y-4">
                {paginatedData.length === 0 ? (
                  <div className="alert alert-info">
                    <span>Tidak ada riwayat sewa.</span>
                  </div>
                ) : (
                  paginatedData.map((rental: Rental) => (
                    <div
                      key={rental.id}
                      className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{rental.rental_code}</h3>
                            <p className="text-sm text-base-content/60">
                              {rental.rental_date} hingga {rental.return_due_date}
                            </p>
                            {rental.return_actual_date && (
                              <p className="text-sm text-base-content/60">
                                Dikembalikan: {rental.return_actual_date}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">{formatPrice(rental.grand_total || 0)}</p>
                            <span className={`badge badge-sm ${getStatusBadgeColor(rental.status)}`}>
                              {rental.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-wrap mt-2">
                          {rental.rentalItems?.slice(0, 3).map((item) => (
                            <span key={item.id} className="badge badge-outline text-xs">
                              {item.item?.name} x{item.quantity}
                            </span>
                          ))}
                          {(rental.rentalItems?.length || 0) > 3 && (
                            <span className="badge badge-outline text-xs">
                              +{(rental.rentalItems?.length || 0) - 3} lagi
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2 justify-end mt-4">
                          {["returned", "completed"].includes(rental.status) ? (
                            <button
                              className="btn btn-success btn-sm btn-disabled"
                              disabled
                            >
                              ✅ Selesai
                            </button>
                          ) : (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => setSelectedItem(rental)}
                            >
                              👁️ Lihat Detail
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "pembayaran" && (
              <div className="space-y-4">
                {paginatedData.length === 0 ? (
                  <div className="alert alert-info">
                    <span>Tidak ada pembayaran.</span>
                  </div>
                ) : (
                  paginatedData.map((payment: Payment) => (
                    <div
                      key={payment.id}
                      className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg capitalize">{payment.method}</h3>
                            <p className="text-sm text-base-content/60">
                              Pesanan #{payment.rental_id}
                            </p>
                            {payment.paid_at && (
                              <p className="text-sm text-base-content/60">
                                Dikonfirmasi: {new Date(payment.paid_at).toLocaleDateString("id-ID")}
                              </p>
                            )}
                            {payment.payment_reference && (
                              <p className="text-xs text-base-content/60 mt-1">Ref: {payment.payment_reference}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">{formatPrice(payment.amount_paid || 0)}</p>
                            <span className={`badge badge-sm ${getStatusBadgeColor(payment.status)}`}>
                              {payment.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 justify-end mt-4">
                          {payment.status === "confirmed" ? (
                            <button
                              className="btn btn-success btn-sm btn-disabled"
                              disabled
                            >
                              ✅ Selesai
                            </button>
                          ) : payment.status === "pending" ? (
                            <button
                              className="btn btn-warning btn-sm"
                              onClick={() => setSelectedItem(payment)}
                            >
                              ⏳ Menunggu Konfirmasi
                            </button>
                          ) : (
                            <button
                              className="btn btn-error btn-sm"
                              onClick={() => setSelectedItem(payment)}
                            >
                              ❌ Ditolak
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === "aktivitas" && (
              <div className="space-y-3">
                {paginatedData.length === 0 ? (
                  <div className="alert alert-info">
                    <span>Tidak ada aktivitas.</span>
                  </div>
                ) : (
                  paginatedData.map((activity: ActivityLog) => {
                    const relatedRental = rentals.find((r) => r.rental_code === activity.details.rental_code);
                    return (
                      <div
                        key={`${activity.type}-${activity.id}`}
                        className="flex gap-4 p-4 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
                      >
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">{activity.title}</h4>
                            <span className={`badge badge-sm ${activity.color}`}>
                              {new Date(activity.timestamp).toLocaleDateString("id-ID")}
                            </span>
                          </div>
                          <p className="text-sm text-base-content/70">{activity.description}</p>
                          {relatedRental && relatedRental.status === "unpaid" && (
                            <div className="flex gap-2 mt-3">
                              <button
                                className="btn btn-primary btn-xs"
                                onClick={() => navigate(`/payment/${relatedRental.uuid}`)}
                              >
                                💳 Bayar Sekarang
                              </button>
                              <button
                                className="btn btn-ghost btn-xs"
                                onClick={() => setSelectedItem(activity)}
                              >
                                👁️ Detail
                              </button>
                            </div>
                          )}
                          {!relatedRental && (
                            <button
                              className="btn btn-ghost btn-xs mt-3"
                              onClick={() => setSelectedItem(activity)}
                            >
                              👁️ Lihat Detail
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Pagination */}
            {tabData.length > pageSize && (
              <div className="flex items-center justify-between mt-6 p-4 bg-base-200 rounded-lg">
                <span className="text-sm">
                  Halaman {page} dari {totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    className="btn btn-sm"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                  >
                    Sebelumnya
                  </button>
                  <button
                    className="btn btn-sm"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-base-100 rounded-xl shadow-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {selectedItem && "rental_code" in selectedItem
                  ? "Detail Pesanan/Sewa"
                  : selectedItem && "method" in selectedItem
                  ? "Detail Pembayaran"
                  : "Detail Aktivitas"}
              </h3>
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => setSelectedItem(null)}
              >
                ✕
              </button>
            </div>

            {selectedItem && "rental_code" in selectedItem && (
              <dl className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Kode</dt>
                    <dd className="font-semibold">{(selectedItem as Rental).rental_code}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Status</dt>
                    <dd>
                      <span className={`badge ${getStatusBadgeColor((selectedItem as Rental).status)}`}>
                        {(selectedItem as Rental).status}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Tanggal Mulai</dt>
                    <dd>{(selectedItem as Rental).rental_date}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Jatuh Tempo</dt>
                    <dd>{(selectedItem as Rental).return_due_date}</dd>
                  </div>
                  {(selectedItem as Rental).return_actual_date && (
                    <div>
                      <dt className="text-base-content/70 text-xs uppercase">Dikembalikan</dt>
                      <dd>{(selectedItem as Rental).return_actual_date}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Total Harga</dt>
                    <dd className="font-semibold">{formatPrice((selectedItem as Rental).total_price || 0)}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Diskon</dt>
                    <dd className="font-semibold">{formatPrice((selectedItem as Rental).discount_total || 0)}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Grand Total</dt>
                    <dd className="font-bold text-lg">{formatPrice((selectedItem as Rental).grand_total || 0)}</dd>
                  </div>
                </div>

                {(selectedItem as Rental).rentalItems && (selectedItem as Rental).rentalItems!.length > 0 && (
                  <div className="mt-4">
                    <dt className="text-base-content/70 text-xs uppercase font-semibold mb-2">Item Sewa</dt>
                    <div className="space-y-2">
                      {(selectedItem as Rental).rentalItems!.map((item, idx) => (
                        <div key={idx} className="flex justify-between bg-base-200 p-2 rounded text-xs">
                          <span>{item.item?.name}</span>
                          <div className="flex gap-2">
                            <span>x{item.quantity}</span>
                            <span className="font-semibold">{formatPrice(item.total_price || 0)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(selectedItem as Rental).notes && (
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Catatan</dt>
                    <dd className="text-sm bg-base-200 p-2 rounded">{(selectedItem as Rental).notes}</dd>
                  </div>
                )}
              </dl>
            )}

            {selectedItem && "method" in selectedItem && (
              <dl className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Metode</dt>
                    <dd className="font-semibold capitalize">{(selectedItem as Payment).method}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Status</dt>
                    <dd>
                      <span className={`badge ${getStatusBadgeColor((selectedItem as Payment).status)}`}>
                        {(selectedItem as Payment).status}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Pesanan</dt>
                    <dd>#{(selectedItem as Payment).rental_id}</dd>
                  </div>
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Jumlah Dibayar</dt>
                    <dd className="font-semibold">{formatPrice((selectedItem as Payment).amount_paid || 0)}</dd>
                  </div>
                  {(selectedItem as Payment).paid_at && (
                    <div>
                      <dt className="text-base-content/70 text-xs uppercase">Dikonfirmasi</dt>
                      <dd>{new Date((selectedItem as Payment).paid_at).toLocaleString("id-ID")}</dd>
                    </div>
                  )}
                </div>

                {(selectedItem as Payment).payment_reference && (
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Referensi</dt>
                    <dd className="font-mono text-xs bg-base-200 p-2 rounded break-all">
                      {(selectedItem as Payment).payment_reference}
                    </dd>
                  </div>
                )}

                {(selectedItem as Payment).proof_of_payment && (
                  <div>
                    <dt className="text-base-content/70 text-xs uppercase">Bukti Pembayaran</dt>
                    <dd className="text-xs text-base-content/70">{(selectedItem as Payment).proof_of_payment}</dd>
                  </div>
                )}
              </dl>
            )}

            {selectedItem && "title" in selectedItem && (
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-base-content/70 text-xs uppercase">Tipe</dt>
                  <dd className="font-semibold">{(selectedItem as ActivityLog).title}</dd>
                </div>
                <div>
                  <dt className="text-base-content/70 text-xs uppercase">Deskripsi</dt>
                  <dd>{(selectedItem as ActivityLog).description}</dd>
                </div>
                <div>
                  <dt className="text-base-content/70 text-xs uppercase">Waktu</dt>
                  <dd>{new Date((selectedItem as ActivityLog).timestamp).toLocaleString("id-ID")}</dd>
                </div>
                {(selectedItem as ActivityLog).details && (
                  <>
                    {(selectedItem as ActivityLog).details.rental_code && (
                      <div>
                        <dt className="text-base-content/70 text-xs uppercase">Kode Pesanan</dt>
                        <dd className="font-semibold">{(selectedItem as ActivityLog).details.rental_code}</dd>
                      </div>
                    )}
                    {(selectedItem as ActivityLog).details.amount && (
                      <div>
                        <dt className="text-base-content/70 text-xs uppercase">Jumlah</dt>
                        <dd className="font-semibold">{formatPrice((selectedItem as ActivityLog).details.amount)}</dd>
                      </div>
                    )}
                  </>
                )}
              </dl>
            )}

            <div className="flex justify-end pt-4 border-t">
              <button className="btn btn-primary" onClick={() => setSelectedItem(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
