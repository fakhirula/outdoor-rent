import { useEffect, useState } from "react";
import { useAuth } from '../../hooks';
import type { Reservation, Item } from '../../api';
import { Table, type Column } from "../../components/Table";

export function AdminReservationsPage() {
  const { client } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [formData, setFormData] = useState({
    item_uuid: "",
    start_date: "",
    end_date: "",
    quantity: 1,
    notes: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [reservationsRes, itemsRes] = await Promise.all([
        client.getReservations(),
        client.getItems(),
      ]);
      setReservations(reservationsRes.data ?? []);
      setItems(itemsRes.data ?? []);
    } catch (e) {
      console.error("Error fetching reservations:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreateModal = () => {
    setEditingReservation(null);
    setFormData({
      item_uuid: "",
      start_date: "",
      end_date: "",
      quantity: 1,
      notes: "",
    });
    setShowModal(true);
  };

  const openEditModal = (reservation: Reservation) => {
    setEditingReservation(reservation);
    const startDate = reservation.start_date?.split("T")[0] || "";
    const endDate = reservation.end_date?.split("T")[0] || "";
    setFormData({
      item_uuid: reservation.item?.uuid || "",
      start_date: startDate,
      end_date: endDate,
      quantity: reservation.quantity,
      notes: reservation.notes || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingReservation) {
        await client.updateReservation(editingReservation.uuid, {
          notes: formData.notes,
        });
      } else {
        await client.createReservation({
          item_uuid: formData.item_uuid,
          start_date: formData.start_date,
          end_date: formData.end_date,
          quantity: formData.quantity,
          notes: formData.notes,
        });
      }
      setShowModal(false);
      fetchData();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (reservation: Reservation) => {
    if (!window.confirm("Hapus reservasi ini?")) return;
    try {
      await client.deleteReservation(reservation.uuid);
      fetchData();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleStatusUpdate = async (reservation: Reservation, newStatus: string) => {
    try {
      await client.updateReservation(reservation.uuid, { status: newStatus });
      fetchData();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const columns: Column<Reservation>[] = [
    {
      key: "item",
      label: "Item",
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold">{row.item?.name || "-"}</p>
          <p className="text-xs text-base-content/60">Qty: {row.quantity}</p>
        </div>
      ),
    },
    {
      key: "start_date",
      label: "Tanggal Mulai",
      sortable: true,
      render: (row) => new Date(row.start_date).toLocaleDateString("id-ID"),
    },
    {
      key: "end_date",
      label: "Tanggal Selesai",
      sortable: true,
      render: (row) => new Date(row.end_date).toLocaleDateString("id-ID"),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusUpdate(row, e.target.value)}
          className={`select select-sm ${
            row.status === "confirmed"
              ? "select-success"
              : row.status === "cancelled"
              ? "select-error"
              : "select-warning"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
          <option value="completed">Completed</option>
        </select>
      ),
    },
    {
      key: "notes",
      label: "Catatan",
      render: (row) => (
        <span className="text-sm text-base-content/70">{row.notes || "-"}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reservasi</h1>
            <p className="text-base-content/70 mt-1">Kelola reservasi item rental</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            Tambah Reservasi
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Total</p>
                  <p className="text-2xl font-bold">{reservations.length}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Pending</p>
                  <p className="text-2xl font-bold">
                    {reservations.filter((r) => r.status === "pending").length}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Confirmed</p>
                  <p className="text-2xl font-bold">
                    {reservations.filter((r) => r.status === "confirmed").length}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Cancelled</p>
                  <p className="text-2xl font-bold">
                    {reservations.filter((r) => r.status === "cancelled").length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <Table
              data={reservations}
              columns={columns}
              keyExtractor={(row) => row.uuid}
              loading={loading}
              searchable
              searchKeys={["item.name", "status", "notes"]}
              emptyMessage="Belum ada reservasi"
              actions={(row) => (
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(row)}
                    className="btn btn-sm btn-ghost text-black"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(row)}
                    className="btn btn-sm btn-ghost text-black"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              )}
            />
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg mb-4">
                {editingReservation ? "Edit Reservasi" : "Tambah Reservasi"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {!editingReservation && (
                  <>
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Item</span>
                      </label>
                      <select
                        className="select select-bordered"
                        value={formData.item_uuid}
                        onChange={(e) => setFormData({ ...formData, item_uuid: e.target.value })}
                        required
                      >
                        <option value="">Pilih Item</option>
                        {items.map((item) => (
                          <option key={item.uuid} value={item.uuid}>
                            {item.name} (Tersedia: {item.quantity_available})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Tanggal Mulai</span>
                      </label>
                      <input
                        type="date"
                        className="input input-bordered"
                        value={formData.start_date}
                        onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Tanggal Selesai</span>
                      </label>
                      <input
                        type="date"
                        className="input input-bordered"
                        value={formData.end_date}
                        onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Jumlah</span>
                      </label>
                      <input
                        type="number"
                        className="input input-bordered"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                        min={1}
                        required
                      />
                    </div>
                  </>
                )}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Catatan</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="modal-action">
                  <button type="button" onClick={() => setShowModal(false)} className="btn">
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
  );
}
