import { useEffect, useState } from "react";
import { AdminLayout } from "./AdminLayout";
import type { Brand } from "../../api";
import { ApiClient, loadToken } from "../../api";
import { getApiBaseUrl } from "../../lib/env";
import { Table, type Column } from "../../components/Table";

export function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    logo: "",
    website: "",
    is_active: true,
  });

  const client = new ApiClient(getApiBaseUrl(), loadToken());

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const res = await client.getBrands();
      setBrands(res.data ?? []);
    } catch (e) {
      console.error("Error fetching brands:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const openCreateModal = () => {
    setEditingBrand(null);
    setFormData({
      name: "",
      description: "",
      logo: "",
      website: "",
      is_active: true,
    });
    setShowModal(true);
  };

  const openEditModal = (brand: Brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
      description: brand.description || "",
      logo: brand.logo || "",
      website: brand.website || "",
      is_active: brand.is_active,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        description: formData.description || undefined,
        logo: formData.logo || undefined,
        website: formData.website || undefined,
        is_active: formData.is_active,
      };

      if (editingBrand) {
        await client.updateBrand(editingBrand.uuid, payload);
      } else {
        await client.createBrand(payload);
      }
      setShowModal(false);
      fetchBrands();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const handleDelete = async (brand: Brand) => {
    if (!window.confirm(`Hapus brand "${brand.name}"?`)) return;
    try {
      await client.deleteBrand(brand.uuid);
      fetchBrands();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const toggleActive = async (brand: Brand) => {
    try {
      await client.updateBrand(brand.uuid, {
        is_active: !brand.is_active,
      });
      fetchBrands();
    } catch (e) {
      alert("Error: " + String(e));
    }
  };

  const columns: Column<Brand>[] = [
    {
      key: "name",
      label: "Brand",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          {row.logo ? (
            <img src={row.logo} alt={row.name} className="w-10 h-10 object-contain rounded" />
          ) : (
            <div className="w-10 h-10 bg-base-200 rounded flex items-center justify-center text-xl">
              🏷️
            </div>
          )}
          <div>
            <p className="font-semibold">{row.name}</p>
            {row.website && (
              <a
                href={row.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                🔗 {new URL(row.website).hostname}
              </a>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "description",
      label: "Deskripsi",
      render: (row) => (
        <span className="text-sm text-base-content/70 line-clamp-2">
          {row.description || "-"}
        </span>
      ),
    },
    {
      key: "is_active",
      label: "Status",
      sortable: true,
      render: (row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleActive(row);
          }}
          className={`badge ${row.is_active ? "badge-success" : "badge-error"}`}
        >
          {row.is_active ? "Aktif" : "Nonaktif"}
        </button>
      ),
    },
  ];

  // Calculate stats
  const stats = {
    total: brands.length,
    active: brands.filter((b) => b.is_active).length,
    inactive: brands.filter((b) => !b.is_active).length,
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">🏷️ Brand</h1>
            <p className="text-base-content/70 mt-1">Kelola brand/merk produk outdoor</p>
          </div>
          <button onClick={openCreateModal} className="btn btn-primary">
            ➕ Tambah Brand
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Total Brand</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <span className="text-2xl">🏷️</span>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Aktif</p>
                  <p className="text-2xl font-bold text-success">{stats.active}</p>
                </div>
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 shadow border border-base-300">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-base-content/60">Nonaktif</p>
                  <p className="text-2xl font-bold text-error">{stats.inactive}</p>
                </div>
                <span className="text-2xl">❌</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <Table
              data={brands}
              columns={columns}
              keyExtractor={(row) => row.uuid}
              loading={loading}
              searchable
              searchKeys={["name", "description", "website"]}
              emptyMessage="Belum ada brand"
              onRowClick={(row) => openEditModal(row)}
              actions={(row) => (
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(row);
                    }}
                    className="btn btn-sm btn-ghost"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(row);
                    }}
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
            <div className="modal-box max-w-2xl">
              <h3 className="font-bold text-lg mb-4">
                {editingBrand ? "✏️ Edit Brand" : "➕ Tambah Brand"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Nama Brand *</span>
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
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    placeholder="Deskripsi singkat tentang brand ini..."
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Logo URL</span>
                  </label>
                  <input
                    type="url"
                    className="input input-bordered"
                    value={formData.logo}
                    onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                    placeholder="https://example.com/logo.png"
                  />
                  <label className="label">
                    <span className="label-text-alt">URL gambar logo brand</span>
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Website</span>
                  </label>
                  <input
                    type="url"
                    className="input input-bordered"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://example.com"
                  />
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={formData.is_active}
                      onChange={(e) =>
                        setFormData({ ...formData, is_active: e.target.checked })
                      }
                    />
                    <span className="label-text">Brand Aktif</span>
                  </label>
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
