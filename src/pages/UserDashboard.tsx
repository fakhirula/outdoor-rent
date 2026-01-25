import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { Rental, Payment } from "../api/client";
import { formatPrice } from "../lib/utils";

type TabKey = "rental" | "pembelian";

export default function UserDashboard() {
  const { user, token, client } = useAuth();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>("rental");
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [rentalPage, setRentalPage] = useState(1);
  const [paymentPage, setPaymentPage] = useState(1);
  const pageSize = 10;

  const isLoggedIn = !!token;

  const userRentals = useMemo(() => {
    if (!user) return [];
    return [...rentals]
      .filter((r) => r.user_id === user.id)
      .sort((a, b) => (new Date(b.rental_date).getTime() || 0) - (new Date(a.rental_date).getTime() || 0));
  }, [rentals, user]);

  const userPayments = useMemo(() => {
    if (!user) return [];
    return [...payments]
      .filter((p) => !!p.id)
      .sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
  }, [payments, user]);

  const paginatedRentals = useMemo(() => {
    const start = (rentalPage - 1) * pageSize;
    return userRentals.slice(start, start + pageSize);
  }, [rentalPage, userRentals]);

  const paginatedPayments = useMemo(() => {
    const start = (paymentPage - 1) * pageSize;
    return userPayments.slice(start, start + pageSize);
  }, [paymentPage, userPayments]);

  const rentalTotalPages = Math.max(1, Math.ceil(userRentals.length / pageSize) || 1);
  const paymentTotalPages = Math.max(1, Math.ceil(userPayments.length / pageSize) || 1);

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

  const Table = ({
    headers,
    rows,
    page,
    totalPages,
    onPrev,
    onNext,
  }: {
    headers: string[];
    rows: { cells: React.ReactNode[]; onSelect: () => void }[];
    page: number;
    totalPages: number;
    onPrev: () => void;
    onNext: () => void;
  }) => (
    <div className="overflow-x-auto rounded-lg border border-base-300 shadow-sm bg-base-100">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} className="text-xs uppercase tracking-wide text-base-content/70">{h}</th>
            ))}
            <th className="text-xs uppercase tracking-wide text-base-content/70">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length + 1} className="text-center text-sm text-base-content/70 py-6">
                Tidak ada data.
              </td>
            </tr>
          ) : (
            rows.map(({ cells, onSelect }, idx) => (
              <tr key={idx}>
                {cells.map((cell, cIdx) => (
                  <td key={cIdx} className="text-sm">{cell}</td>
                ))}
                <td className="text-sm">
                  <button
                    className="btn btn-ghost btn-xs"
                    onClick={onSelect}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="flex items-center justify-between px-4 py-3 border-t border-base-300 text-sm">
        <span className="text-base-content/70">Halaman {page} dari {totalPages}</span>
        <div className="flex items-center gap-2">
          <button className="btn btn-sm" onClick={onPrev} disabled={page <= 1}>Sebelumnya</button>
          <button className="btn btn-sm" onClick={onNext} disabled={page >= totalPages}>Berikutnya</button>
        </div>
      </div>
    </div>
  );

  const rentalRows = paginatedRentals.map((r) => ({
    cells: [
      <span className="font-semibold" key="code">{r.rental_code}</span>,
      <span key="date">{r.rental_date}</span>,
      <span key="due">{r.return_due_date}</span>,
      <span key="status" className="badge badge-sm badge-ghost">{r.status}</span>,
      <span key="total" className="font-medium">{formatPrice(r.grand_total || 0)}</span>,
    ],
    onSelect: () => {
      setSelectedRental(r);
      setSelectedPayment(null);
    },
  }));

  const paymentRows = paginatedPayments.map((p) => ({
    cells: [
      <span className="font-semibold" key="method">{p.method}</span>,
      <span key="rental">Rental #{p.rental_id}</span>,
      <span key="status" className="badge badge-sm badge-ghost">{p.status}</span>,
      <span key="amount" className="font-medium">{formatPrice(p.amount_paid || 0)}</span>,
    ],
    onSelect: () => {
      setSelectedPayment(p);
      setSelectedRental(null);
    },
  }));

  return (
    <div className="bg-base-100 min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 grid-cols-12">
        <aside className="bg-base-200 border border-base-300 rounded-xl shadow-sm p-4 space-y-3 col-span-12 md:col-span-3">
          <p className="text-xs uppercase text-base-content/60 font-semibold">Riwayat</p>
          <button
            className={`btn btn-sm w-full justify-start ${tab === "rental" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => {
              setTab("rental");
              setRentalPage(1);
            }}
          >
            Rental
          </button>
          <button
            className={`btn btn-sm w-full justify-start ${tab === "pembelian" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => {
              setTab("pembelian");
              setPaymentPage(1);
            }}
          >
            Pembelian
          </button>
        </aside>

        <section className="space-y-4 col-span-12 md:col-span-9">
          <div>
            <p className="text-sm text-base-content/60">Ringkasan Aktivitas</p>
            <h1 className="text-2xl font-bold text-base-content">Riwayat {tab === "rental" ? "Rental" : "Pembelian"}</h1>
          </div>

          {loading && (
            <div className="alert alert-info shadow">
              <span>Memuat riwayat...</span>
            </div>
          )}
          {error && (
            <div className="alert alert-error shadow">
              <span>{error}</span>
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-3">
              {tab === "rental" && (
                <Table
                  headers={["Kode", "Mulai", "Jatuh Tempo", "Status", "Total"]}
                  rows={rentalRows}
                  page={rentalPage}
                  totalPages={rentalTotalPages}
                  onPrev={() => setRentalPage((p) => Math.max(1, p - 1))}
                  onNext={() => setRentalPage((p) => Math.min(rentalTotalPages, p + 1))}
                />
              )}
              {tab === "pembelian" && (
                <Table
                  headers={["Metode", "Referensi", "Status", "Jumlah"]}
                  rows={paymentRows}
                  page={paymentPage}
                  totalPages={paymentTotalPages}
                  onPrev={() => setPaymentPage((p) => Math.max(1, p - 1))}
                  onNext={() => setPaymentPage((p) => Math.min(paymentTotalPages, p + 1))}
                />
              )}
            </div>
          )}
        </section>
      </div>

      {(selectedRental || selectedPayment) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-base-100 rounded-xl shadow-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Detail {selectedRental ? "Rental" : "Pembelian"}
              </h3>
              <button className="btn btn-sm btn-ghost" onClick={() => { setSelectedRental(null); setSelectedPayment(null); }}>✕</button>
            </div>
            {selectedRental && (
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-base-content/70">Kode</dt><dd className="font-semibold">{selectedRental.rental_code}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Mulai</dt><dd>{selectedRental.rental_date}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Jatuh Tempo</dt><dd>{selectedRental.return_due_date}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Status</dt><dd className="badge badge-sm badge-ghost">{selectedRental.status}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Total</dt><dd className="font-semibold">{formatPrice(selectedRental.grand_total || 0)}</dd></div>
              </dl>
            )}
            {selectedPayment && (
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-base-content/70">Metode</dt><dd className="font-semibold">{selectedPayment.method}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Rental</dt><dd>#{selectedPayment.rental_id}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Status</dt><dd className="badge badge-sm badge-ghost">{selectedPayment.status}</dd></div>
                <div className="flex justify-between"><dt className="text-base-content/70">Jumlah</dt><dd className="font-semibold">{formatPrice(selectedPayment.amount_paid || 0)}</dd></div>
                {selectedPayment.payment_reference && (
                  <div className="flex justify-between"><dt className="text-base-content/70">Ref</dt><dd>{selectedPayment.payment_reference}</dd></div>
                )}
              </dl>
            )}
            <div className="flex justify-end">
              <button className="btn btn-primary" onClick={() => { setSelectedRental(null); setSelectedPayment(null); }}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
