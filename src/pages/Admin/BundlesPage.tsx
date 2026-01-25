import React, { useEffect, useState } from 'react';
import { ApiClient, type Bundle, type BundleItem, type Item } from '../../api';

const api = new ApiClient(import.meta.env.BUN_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1');

export default function BundlesPage() {
  const [bundles, setBundles] = useState<Bundle[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [editingBundle, setEditingBundle] = useState<Bundle | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price_per_day: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [itemsFormData, setItemsFormData] = useState<Array<{ item_uuid: string; quantity: number }>>([
    { item_uuid: '', quantity: 1 }
  ]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.setToken(token);
    loadBundles();
    loadItems();
  }, []);

  const loadBundles = async () => {
    try {
      setLoading(true);
      const res = await api.getBundles();
      setBundles(res.data);
    } catch (error) {
      console.error('Failed to load bundles:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadItems = async () => {
    try {
      const res = await api.getItems();
      setItems(res.data);
    } catch (error) {
      console.error('Failed to load items:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        description: formData.description || undefined,
        price_per_day: Number(formData.price_per_day),
        status: formData.status,
      };

      if (editingBundle) {
        await api.updateBundle(editingBundle.uuid, payload);
      } else {
        await api.createBundle(payload);
      }

      setShowModal(false);
      resetForm();
      loadBundles();
    } catch (error) {
      console.error('Failed to save bundle:', error);
      alert('Gagal menyimpan bundle');
    }
  };

  const handleDelete = async (uuid: string) => {
    if (!confirm('Yakin ingin menghapus bundle ini?')) return;
    
    try {
      await api.deleteBundle(uuid);
      loadBundles();
    } catch (error) {
      console.error('Failed to delete bundle:', error);
      alert('Gagal menghapus bundle');
    }
  };

  const handleAddItems = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBundle) return;

    try {
      const validItems = itemsFormData.filter(item => item.item_uuid && item.quantity > 0);
      await api.addItemsToBundle(selectedBundle.uuid, validItems);
      setShowItemsModal(false);
      setItemsFormData([{ item_uuid: '', quantity: 1 }]);
      loadBundles();
      alert('Item berhasil ditambahkan ke bundle');
    } catch (error) {
      console.error('Failed to add items:', error);
      alert('Gagal menambahkan item ke bundle');
    }
  };

  const handleRemoveItem = async (bundleUuid: string, itemId: number) => {
    if (!confirm('Yakin ingin menghapus item dari bundle?')) return;

    try {
      await api.removeItemFromBundle(bundleUuid, itemId);
      loadBundles();
    } catch (error) {
      console.error('Failed to remove item:', error);
      alert('Gagal menghapus item dari bundle');
    }
  };

  const openCreateModal = () => {
    setEditingBundle(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (bundle: Bundle) => {
    setEditingBundle(bundle);
    setFormData({
      name: bundle.name,
      description: bundle.description || '',
      price_per_day: bundle.price_per_day.toString(),
      status: bundle.status,
    });
    setShowModal(true);
  };

  const openItemsModal = (bundle: Bundle) => {
    setSelectedBundle(bundle);
    setItemsFormData([{ item_uuid: '', quantity: 1 }]);
    setShowItemsModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price_per_day: '',
      status: 'active',
    });
  };

  const addItemRow = () => {
    setItemsFormData([...itemsFormData, { item_uuid: '', quantity: 1 }]);
  };

  const removeItemRow = (index: number) => {
    setItemsFormData(itemsFormData.filter((_, i) => i !== index));
  };

  const updateItemRow = (index: number, field: 'item_uuid' | 'quantity', value: string | number) => {
    const updated = [...itemsFormData];
    updated[index] = { ...updated[index], [field]: value };
    setItemsFormData(updated);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Bundles/Paket</h1>
        <button onClick={openCreateModal} className="btn btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Bundle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bundles.map((bundle) => (
          <div key={bundle.id} className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <div className="flex justify-between items-start">
                <h2 className="card-title">{bundle.name}</h2>
                <div className={`badge ${bundle.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                  {bundle.status}
                </div>
              </div>
              
              {bundle.description && (
                <p className="text-sm text-gray-600">{bundle.description}</p>
              )}

              <div className="mt-2">
                <div className="text-2xl font-bold text-primary">
                  Rp {bundle.price_per_day.toLocaleString()}
                  <span className="text-sm font-normal text-gray-500">/hari</span>
                </div>
              </div>

              {bundle.items && bundle.items.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold text-sm mb-2">Items dalam paket:</p>
                  <ul className="space-y-1">
                    {bundle.items.map((bundleItem) => (
                      <li key={bundleItem.id} className="flex justify-between items-center text-sm">
                        <span>
                          {bundleItem.item?.name || `Item #${bundleItem.item_id}`}
                          <span className="text-gray-500 ml-2">x{bundleItem.quantity}</span>
                        </span>
                        <button
                          onClick={() => handleRemoveItem(bundle.uuid, bundleItem.item_id)}
                          className="btn btn-ghost btn-xs text-error"
                          title="Hapus item"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="card-actions justify-end mt-4">
                <button
                  onClick={() => openItemsModal(bundle)}
                  className="btn btn-sm btn-outline btn-info"
                >
                  + Item
                </button>
                <button
                  onClick={() => openEditModal(bundle)}
                  className="btn btn-sm btn-outline btn-warning"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(bundle.uuid)}
                  className="btn btn-sm btn-outline btn-error"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {bundles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Belum ada bundle. Klik "Tambah Bundle" untuk membuat paket baru.</p>
        </div>
      )}

      {/* Modal Create/Edit Bundle */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">
              {editingBundle ? 'Edit Bundle' : 'Tambah Bundle Baru'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Nama Bundle *</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Deskripsi</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="textarea textarea-bordered"
                  rows={3}
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Harga per Hari *</span>
                </label>
                <input
                  type="number"
                  value={formData.price_per_day}
                  onChange={(e) => setFormData({ ...formData, price_per_day: e.target.value })}
                  className="input input-bordered"
                  min="0"
                  step="1000"
                  required
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Status</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                  className="select select-bordered"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="modal-action">
                <button type="button" onClick={() => setShowModal(false)} className="btn">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBundle ? 'Update' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add Items to Bundle */}
      {showItemsModal && selectedBundle && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-4">
              Tambah Item ke "{selectedBundle.name}"
            </h3>
            <form onSubmit={handleAddItems}>
              {itemsFormData.map((item, index) => (
                <div key={index} className="flex gap-2 mb-3">
                  <div className="form-control flex-1">
                    <select
                      value={item.item_uuid}
                      onChange={(e) => updateItemRow(index, 'item_uuid', e.target.value)}
                      className="select select-bordered"
                      required
                    >
                      <option value="">Pilih Item</option>
                      {items.map((it) => (
                        <option key={it.uuid} value={it.uuid}>
                          {it.name} - Rp {it.rental_price_per_day.toLocaleString()}/hari
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-control w-24">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItemRow(index, 'quantity', Number(e.target.value))}
                      className="input input-bordered"
                      min="1"
                      required
                    />
                  </div>
                  {itemsFormData.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItemRow(index)}
                      className="btn btn-error btn-square"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}

              <button type="button" onClick={addItemRow} className="btn btn-sm btn-outline mb-4">
                + Tambah Item
              </button>

              <div className="modal-action">
                <button type="button" onClick={() => setShowItemsModal(false)} className="btn">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Items
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
