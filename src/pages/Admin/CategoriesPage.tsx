import { useEffect, useState } from "react";
import { AdminLayout } from "./AdminLayout";
import type { Category } from "../../api";
import { ApiClient, loadToken } from "../../api";
import { getApiBaseUrl } from "../../lib/env";
import { Table, type Column } from "../../components/Table";

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  const client = new ApiClient(getApiBaseUrl(), loadToken());

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await client.getCategories();
      setCategories(res.data ?? []);
    } catch (e) {
      console.error("Error fetching categories:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setEditingCategory(null);
    setFormData({ name: "", description: "" });
    setShowModal(true);
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setFormData({ name: category.name, description: category.description || "" });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory && editingCategory.uuid) {
        await client.updateCategory(editingCategory.uuid, formData);
      } else {
        await client.createCategory(formData);
      }
      setShowModal(false);
      fetchCategories();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (category: Category) => {
    if (!window.confirm(`Hapus kategori "${category.name}"?`)) return;
    try {
      if (category.uuid) {
        await client.deleteCategory(category.uuid);
        fetchCategories();
      }
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const columns: Column<Category>[] = [
    {
      key: "name",
      label: "Nama Kategori",
      sortable: true,
      render: (row) => <span className="font-semibold">{row.name}</span>,
    },
    {
      key: "description",
      label: "Deskripsi",
      render: (row) => <span className="text-base-content/70">{row.description || "-"}</span>,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">🏷️ Kategori</h1>
            <p className="text-base-content/70 mt-1">Kelola kategori produk rental</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            ➕ Tambah Kategori
          </button>
        </div>

        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <Table
              data={categories}
              columns={columns}
              keyExtractor={(row) => row.id.toString()}
              loading={loading}
              searchable
              searchKeys={["name", "description"]}
              emptyMessage="Belum ada kategori"
              actions={(row) => (
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(row)}
                    className="btn btn-sm btn-ghost"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(row)}
                    className="btn btn-sm btn-ghost text-error"
                  >
                    🗑️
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
                {editingCategory ? "Edit Kategori" : "Tambah Kategori"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Nama Kategori</span>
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
                    <span className="label-text">Deskripsi</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
    </AdminLayout>
  );
}
