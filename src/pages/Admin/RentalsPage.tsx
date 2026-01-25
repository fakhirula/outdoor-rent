import { useEffect, useState } from "react";
import type { Rental } from '../../api';
import { useAuth } from '../../hooks/useAuth';

interface RentalFormData {
  status: string;
  payment_status: string;
  deposit_status: string;
  notes: string;
}

export function AdminRentalsPage() {
  const { client } = useAuth();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRental, setEditingRental] = useState<Rental | null>(null);
  const [formData, setFormData] = useState<RentalFormData>({
    status: "",
    payment_status: "",
    deposit_status: "",
    notes: "",
  });
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const fetchRentals = async () => {
    try {
      setLoading(true);
      const res = await client.getRentals();
      setRentals(res.data ?? []);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const openEditModal = (rental: Rental) => {
    setEditingRental(rental);
    setFormData({
      status: rental.status,
      payment_status: rental.payment_status,
      deposit_status: rental.deposit_status,
      notes: rental.notes || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRental) return;

    try {
      await client.updateRental(editingRental.uuid, {
        status: formData.status,
        payment_status: formData.payment_status,
        deposit_status: formData.deposit_status,
        notes: formData.notes || undefined,
      });

      setShowModal(false);
      fetchRentals();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (rental: Rental) => {
    if (!confirm(`Hapus rental "${rental.rental_code}"?`)) return;
    try {
      await client.deleteRental(rental.uuid);
      fetchRentals();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const filteredRentals = filterStatus === "all" 
    ? rentals 
    : rentals.filter(r => r.status === filterStatus);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "badge-warning",
      active: "badge-info",
      ongoing: "badge-primary",
      completed: "badge-success",
      cancelled: "badge-error",
    };
    return styles[status] || "badge-ghost";
  };

  const getPaymentBadge = (status: string) => {
    const styles: Record<string, string> = {
      unpaid: "badge-error",
      partial: "badge-warning",
      paid: "badge-success",
    };
    return styles[status] || "badge-ghost";
  };

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold">Rentals</h1>
            <p className="text-base-content/70">Kelola semua pesanan rental</p>
          </div>
          <div className="flex gap-2">
            <select
              className="select select-bordered select-sm rounded-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Semua Status</option>
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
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
                    <th className="font-bold">Kode Rental</th>
                    <th className="font-bold">Tanggal</th>
                    <th className="font-bold">Jatuh Tempo</th>
                    <th className="font-bold">Status</th>
                    <th className="font-bold">Pembayaran</th>
                    <th className="font-bold">Total</th>
                    <th className="font-bold text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRentals.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-base-content/50">
                        Belum ada rental
                      </td>
                    </tr>
                  ) : (
                    filteredRentals.map((rental) => (
                      <tr key={rental.id} className="hover:bg-base-200/50">
                        <td>
                          <div className="font-mono font-semibold">{rental.rental_code}</div>
                          <div className="text-xs text-base-content/60">User ID: {rental.user_id}</div>
                        </td>
                        <td className="text-sm">
                          {new Date(rental.rental_date).toLocaleDateString("id-ID")}
                        </td>
                        <td className="text-sm">
                          {new Date(rental.return_due_date).toLocaleDateString("id-ID")}
                        </td>
                        <td>
                          <span className={`badge badge-sm rounded-none ${getStatusBadge(rental.status)}`}>
                            {rental.status}
                          </span>
                        </td>
                        <td>
                          <span className={`badge badge-sm rounded-none ${getPaymentBadge(rental.payment_status)}`}>
                            {rental.payment_status}
                          </span>
                        </td>
                        <td className="font-mono font-semibold">
                          Rp {rental.grand_total?.toLocaleString()}
                        </td>
                        <td>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => openEditModal(rental)}
                              className="btn btn-sm btn-ghost rounded-none text-black"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDelete(rental)}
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
        {showModal && editingRental && (
          <div className="modal modal-open">
            <div className="modal-box rounded-none max-w-2xl">
              <h3 className="font-bold text-xl mb-4">
                Edit Rental: {editingRental.rental_code}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Status Rental</span>
                    </label>
                    <select
                      className="select select-bordered rounded-none"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="active">Active</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Status Pembayaran</span>
                    </label>
                    <select
                      className="select select-bordered rounded-none"
                      value={formData.payment_status}
                      onChange={(e) => setFormData({ ...formData, payment_status: e.target.value })}
                    >
                      <option value="unpaid">Unpaid</option>
                      <option value="partial">Partial</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Status Deposit</span>
                  </label>
                  <select
                    className="select select-bordered rounded-none"
                    value={formData.deposit_status}
                    onChange={(e) => setFormData({ ...formData, deposit_status: e.target.value })}
                  >
                    <option value="not_required">Not Required</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="returned">Returned</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Catatan</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered rounded-none"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="bg-base-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Info Rental:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>Total: <span className="font-mono">Rp {editingRental.total_price?.toLocaleString()}</span></div>
                    <div>Diskon: <span className="font-mono">Rp {editingRental.discount_total?.toLocaleString()}</span></div>
                    <div className="col-span-2">Grand Total: <span className="font-mono font-bold">Rp {editingRental.grand_total?.toLocaleString()}</span></div>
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
