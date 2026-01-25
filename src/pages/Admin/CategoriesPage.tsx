import { useEffect, useState } from "react";
import { useAuth } from '../../hooks';
import type { Category } from '../../api';
import { Table, type Column } from "../../components/Table";

export function AdminCategoriesPage() {
  const { client } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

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
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Kategori</h1>
            <p className="text-base-content/70 mt-1">Kelola kategori produk rental</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            Tambah Kategori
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
  );
}
