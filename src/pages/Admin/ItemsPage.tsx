import { useEffect, useState } from "react";
import type { Item, Category, Brand } from '../../api';
import { useAuth } from '../../hooks/useAuth';
import { Table, type Column } from "../../components/Table";

interface ItemFormData {
  name: string;
  description: string;
  category_id: number | string;
  brand_id: number | string;
  rental_price_per_day: number | string;
  quantity_total: number | string;
  status: string;
}

export function AdminItemsPage() {
  const { client } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [formData, setFormData] = useState<ItemFormData>({
    name: "",
    description: "",
    category_id: "",
    brand_id: "",
    rental_price_per_day: "",
    quantity_total: "",
    status: "available",
  });

  const fetchItems = async () => {
    try {
      setLoading(true);
      const [itemsRes, catsRes, brandsRes] = await Promise.all([
        client.getItems(),
        client.getCategories(),
        client.getBrands(),
      ]);
      setItems(itemsRes.data ?? []);
      setCategories(catsRes.data ?? []);
      setBrands(brandsRes.data ?? []);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      description: "",
      category_id: "",
      brand_id: "",
      rental_price_per_day: "",
      quantity_total: "",
      status: "available",
    });
    setShowModal(true);
  };

  const openEditModal = (item: Item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description || "",
      category_id: item.category?.id || "",
      brand_id: item.brand?.id || "",
      rental_price_per_day: item.rental_price_per_day,
      quantity_total: item.quantity_total,
      status: item.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        description: formData.description || undefined,
        category_id: formData.category_id ? Number(formData.category_id) : undefined,
        brand_id: formData.brand_id ? Number(formData.brand_id) : undefined,
        rental_price_per_day: Number(formData.rental_price_per_day),
        quantity_total: Number(formData.quantity_total),
        status: formData.status,
      };

      if (editingItem) {
        await client.updateItem(editingItem.uuid, payload);
      } else {
        await client.createItem(payload);
      }

      setShowModal(false);
      fetchItems();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (item: Item) => {
    if (!confirm(`Hapus item "${item.name}"?`)) return;
    try {
      await client.deleteItem(item.uuid);
      fetchItems();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const columns: Column<Item>[] = [
    {
      key: "name",
      label: "Item",
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-base">{row.name}</p>
          {row.description && (
            <p className="text-sm text-base-content/60 line-clamp-1">
              {row.description}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "category",
      label: "Kategori",
      sortable: true,
      render: (row) => (
        <span className="badge badge-ghost">
          {row.category?.name ?? "-"}
        </span>
      ),
    },
    {
      key: "brand",
      label: "Brand",
      sortable: true,
      render: (row) => (
        <span className="badge badge-outline">
          {row.brand?.name ?? "-"}
        </span>
      ),
    },
    {
      key: "rental_price_per_day",
      label: "Harga/Hari",
      sortable: true,
      render: (row) => (
        <span className="font-mono">Rp {row.rental_price_per_day?.toLocaleString("id-ID")}</span>
      ),
    },
    {
      key: "quantity_available",
      label: "Stok",
      sortable: true,
      render: (row) => (
        <div className="text-sm">
          <span className={`font-bold ${row.quantity_available > 0 ? 'text-success' : 'text-error'}`}>
            {row.quantity_available}
          </span>
          <span className="text-base-content/50"> / {row.quantity_total}</span>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <span className={`badge badge-sm ${
          row.status === "available" ? "badge-success" :
          row.status === "unavailable" ? "badge-error" :
          "badge-warning"
        }`}>
          {row.status}
        </span>
      ),
    },
  ];

  // Calculate stats
  const stats = {
    total: items.length,
    available: items.filter(i => i.status === "available").length,
    rented: items.filter(i => i.status === "rented" || i.quantity_available < i.quantity_total).length,
    unavailable: items.filter(i => i.status === "unavailable").length,
  };

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Items</h1>
            <p className="text-base-content/70 mt-1">Kelola semua item perlengkapan outdoor</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            Tambah Item
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Total Items</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Tersedia</p>
                  <p className="text-2xl font-bold text-success">{stats.available}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Dirental</p>
                  <p className="text-2xl font-bold text-warning">{stats.rented}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Tidak Tersedia</p>
                  <p className="text-2xl font-bold text-error">{stats.unavailable}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Items Table */}
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <Table
              data={items}
              columns={columns}
              keyExtractor={(row) => row.uuid}
              loading={loading}
              searchable
              searchKeys={["name", "description", "category.name"]}
              emptyMessage="Belum ada item"
              onRowClick={(row) => openEditModal(row)}
              actions={(row) => (
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(row);
                    }}
                    className="btn btn-sm btn-ghost text-black"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(row);
                    }}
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
            <div className="modal-box max-w-2xl">
              <h3 className="font-bold text-xl mb-4">
                {editingItem ? "Edit Item" : "Tambah Item Baru"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Nama Item *</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Deskripsi</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Kategori</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    >
                      <option value="">- Pilih -</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Brand</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={formData.brand_id}
                      onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
                    >
                      <option value="">- Pilih -</option>
                      {brands.filter(b => b.is_active).map((brand) => (
                        <option key={brand.id} value={brand.id}>
                          {brand.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Status *</span>
                  </label>
                  <select
                    className="select select-bordered"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    required
                  >
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Harga Sewa/Hari *</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={formData.rental_price_per_day}
                      onChange={(e) => setFormData({ ...formData, rental_price_per_day: e.target.value })}
                      required
                      min="0"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Jumlah Stok *</span>
                    </label>
                    <input
                      type="number"
                      className="input input-bordered"
                      value={formData.quantity_total}
                      onChange={(e) => setFormData({ ...formData, quantity_total: e.target.value })}
                      required
                      min="0"
                    />
                  </div>
                </div>

                <div className="modal-action">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn"
                  >
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingItem ? "Update" : "Tambah"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
  );
}
