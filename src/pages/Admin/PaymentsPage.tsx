import { useEffect, useState } from "react";
import type { Payment } from '../../api';
import { useAuth } from '../../hooks/useAuth';

interface PaymentFormData {
  status: string;
  payment_reference: string;
}

export function AdminPaymentsPage() {
  const { client } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [formData, setFormData] = useState<PaymentFormData>({
    status: "",
    payment_reference: "",
  });
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await client.getPayments();
      setPayments(res.data ?? []);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const openEditModal = (payment: Payment) => {
    setEditingPayment(payment);
    setFormData({
      status: payment.status,
      payment_reference: payment.payment_reference || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPayment) return;

    try {
      await client.updatePayment(editingPayment.uuid, {
        status: formData.status,
        payment_reference: formData.payment_reference || undefined,
      });

      setShowModal(false);
      fetchPayments();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (payment: Payment) => {
    if (!confirm(`Hapus payment ID ${payment.id}?`)) return;
    try {
      await client.deletePayment(payment.uuid);
      fetchPayments();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const filteredPayments = filterStatus === "all"
    ? payments
    : payments.filter(p => p.status === filterStatus);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "badge-warning",
      paid: "badge-success",
      confirmed: "badge-success",
      cancelled: "badge-error",
      failed: "badge-error",
    };
    return styles[status] || "badge-ghost";
  };

  const getMethodBadge = (method: string) => {
    const styles: Record<string, string> = {
      cash: "badge-info",
      transfer: "badge-primary",
      bank_transfer: "badge-primary",
      credit_card: "badge-secondary",
    };
    return styles[method] || "badge-ghost";
  };

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold">Payments</h1>
            <p className="text-base-content/70">Kelola semua transaksi pembayaran</p>
          </div>
          <div className="flex gap-2">
            <select
              className="select select-bordered select-sm rounded-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Semua Status</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <div className="loading loading-spinner loading-lg"></div>
          </div>
        )}
        {error && <div className="alert alert-error rounded-none">{error}</div>}

        {!loading && !error && (
          <div className="card bg-base-100 shadow-sm border border-base-300">
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr className="bg-base-200">
                    <th className="font-bold">ID</th>
                    <th className="font-bold">Rental ID</th>
                    <th className="font-bold">Metode</th>
                    <th className="font-bold">Jumlah</th>
                    <th className="font-bold">Status</th>
                    <th className="font-bold">Referensi</th>
                    <th className="font-bold text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-base-content/50">
                        Belum ada payment
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-base-200/50">
                        <td>
                          <div className="font-mono font-semibold">#{payment.id}</div>
                          <div className="text-xs text-base-content/60">{payment.uuid.slice(0, 8)}</div>
                        </td>
                        <td className="text-sm">
                          Rental #{payment.rental_id}
                        </td>
                        <td>
                          <span className={`badge badge-sm rounded-none ${getMethodBadge(payment.method)}`}>
                            {payment.method}
                          </span>
                        </td>
                        <td className="font-mono font-semibold">
                          Rp {payment.amount_paid?.toLocaleString()}
                        </td>
                        <td>
                          <span className={`badge badge-sm rounded-none ${getStatusBadge(payment.status)}`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="text-sm">
                          {payment.payment_reference || "-"}
                        </td>
                        <td>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => openEditModal(payment)}
                              className="btn btn-sm btn-ghost rounded-none text-black"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(payment)}
                              className="btn btn-sm btn-ghost text-black rounded-none"
                              title="Hapus"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal */}
        {showModal && editingPayment && (
          <div className="modal modal-open">
            <div className="modal-box rounded-none max-w-xl">
              <h3 className="font-bold text-xl mb-4">
                Edit Payment #{editingPayment.id}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Status</span>
                  </label>
                  <select
                    className="select select-bordered rounded-none"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Referensi Pembayaran</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered rounded-none"
                    value={formData.payment_reference}
                    onChange={(e) => setFormData({ ...formData, payment_reference: e.target.value })}
                    placeholder="Nomor referensi / kode transaksi"
                  />
                </div>

                <div className="bg-base-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Info Payment:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Metode: <span className="font-semibold">{editingPayment.method}</span></div>
                    <div>Rental ID: <span className="font-semibold">{editingPayment.rental_id}</span></div>
                    <div className="col-span-2">Amount: <span className="font-mono font-bold">Rp {editingPayment.amount_paid?.toLocaleString()}</span></div>
                  </div>
                </div>

                <div className="modal-action">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn btn-ghost rounded-none"
                  >
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary rounded-none">
                    Update
                  </button>
                </div>
              </form>
            </div>
            <div className="modal-backdrop" onClick={() => setShowModal(false)}></div>
          </div>
        )}
      </div>
  );
}
