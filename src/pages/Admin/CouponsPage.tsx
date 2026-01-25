import React, { useEffect, useState } from 'react';
import { ApiClient, type Coupon } from '../../api';

const api = new ApiClient(import.meta.env.BUN_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1');

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: '',
    description: '',
    applicable_to: 'all',
    applicable_id: '',
    start_date: '',
    end_date: '',
    minimum_rental_days: '',
    max_usage: '',
    status: 'active' as 'active' | 'inactive',
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.setToken(token);
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    try {
      setLoading(true);
      const res = await api.getCoupons();
      setCoupons(res.data);
    } catch (error) {
      console.error('Failed to load coupons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        code: formData.code,
        type: formData.type,
        value: Number(formData.value),
        description: formData.description || undefined,
        applicable_to: formData.applicable_to,
        applicable_id: formData.applicable_id ? Number(formData.applicable_id) : undefined,
        start_date: formData.start_date,
        end_date: formData.end_date,
        minimum_rental_days: formData.minimum_rental_days ? Number(formData.minimum_rental_days) : undefined,
        max_usage: formData.max_usage ? Number(formData.max_usage) : undefined,
        status: formData.status,
      };

      if (editingCoupon) {
        await api.updateCoupon(editingCoupon.id, payload);
      } else {
        await api.createCoupon(payload);
      }

      setShowModal(false);
      resetForm();
      loadCoupons();
    } catch (error) {
      console.error('Failed to save coupon:', error);
      alert('Gagal menyimpan coupon');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin ingin menghapus coupon ini?')) return;
    
    try {
      await api.deleteCoupon(id);
      loadCoupons();
    } catch (error) {
      console.error('Failed to delete coupon:', error);
      alert('Gagal menghapus coupon');
    }
  };

  const openCreateModal = () => {
    setEditingCoupon(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value.toString(),
      description: coupon.description || '',
      applicable_to: coupon.applicable_to || 'all',
      applicable_id: coupon.applicable_id?.toString() || '',
      start_date: coupon.start_date,
      end_date: coupon.end_date,
      minimum_rental_days: coupon.minimum_rental_days?.toString() || '',
      max_usage: coupon.max_usage?.toString() || '',
      status: coupon.status,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      code: '',
      type: 'percentage',
      value: '',
      description: '',
      applicable_to: 'all',
      applicable_id: '',
      start_date: '',
      end_date: '',
      minimum_rental_days: '',
      max_usage: '',
      status: 'active',
    });
  };

  const isExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const isActive = (coupon: Coupon) => {
    const now = new Date();
    const start = new Date(coupon.start_date);
    const end = new Date(coupon.end_date);
    return coupon.status === 'active' && now >= start && now <= end;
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
        <h1 className="text-3xl font-bold">Coupons/Diskon</h1>
        <button onClick={openCreateModal} className="btn btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Coupon
        </button>
      </div>

      <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Code</th>
              <th>Type</th>
              <th>Value</th>
              <th>Period</th>
              <th>Usage</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon, index) => (
              <tr key={coupon.id} className={isExpired(coupon.end_date) ? 'opacity-50' : ''}>
                <td>{index + 1}</td>
                <td>
                  <div className="font-bold text-primary">{coupon.code}</div>
                  {coupon.description && (
                    <div className="text-xs text-gray-500">{coupon.description}</div>
                  )}
                </td>
                <td>
                  <span className={`badge ${coupon.type === 'percentage' ? 'badge-info' : 'badge-warning'}`}>
                    {coupon.type}
                  </span>
                </td>
                <td className="font-semibold">
                  {coupon.type === 'percentage' 
                    ? `${coupon.value}%` 
                    : `Rp ${coupon.value.toLocaleString()}`
                  }
                </td>
                <td>
                  <div className="text-sm">
                    {new Date(coupon.start_date).toLocaleDateString('id-ID')}
                  </div>
                  <div className="text-sm">
                    s/d {new Date(coupon.end_date).toLocaleDateString('id-ID')}
                  </div>
                  {isExpired(coupon.end_date) && (
                    <div className="text-xs text-error">Expired</div>
                  )}
                </td>
                <td>
                  <div className="text-sm">
                    {coupon.current_usage || 0} / {coupon.max_usage || '∞'}
                  </div>
                  {coupon.minimum_rental_days && (
                    <div className="text-xs text-gray-500">Min: {coupon.minimum_rental_days} hari</div>
                  )}
                </td>
                <td>
                  <span className={`badge ${
                    isActive(coupon) ? 'badge-success' : 
                    coupon.status === 'active' ? 'badge-warning' : 
                    'badge-error'
                  }`}>
                    {isActive(coupon) ? 'Active' : coupon.status === 'active' ? 'Scheduled' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(coupon)}
                      className="btn btn-sm btn-outline btn-warning"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(coupon.id)}
                      className="btn btn-sm btn-outline btn-error"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {coupons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Belum ada coupon. Klik "Tambah Coupon" untuk membuat diskon baru.</p>
        </div>
      )}

      {/* Modal Create/Edit */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-4">
              {editingCoupon ? 'Edit Coupon' : 'Tambah Coupon Baru'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Kode Coupon *</span>
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="input input-bordered"
                    placeholder="CAMP10"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Type *</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'percentage' | 'fixed' })}
                    className="select select-bordered"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (Rp)</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">
                      Value * {formData.type === 'percentage' ? '(%)' : '(Rp)'}
                    </span>
                  </label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="input input-bordered"
                    min="0"
                    max={formData.type === 'percentage' ? '100' : undefined}
                    step={formData.type === 'percentage' ? '0.01' : '1000'}
                    required
                  />
                </div>

                <div className="form-control">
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

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Start Date *</span>
                  </label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="input input-bordered"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">End Date *</span>
                  </label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="input input-bordered"
                    min={formData.start_date}
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Min Rental Days</span>
                  </label>
                  <input
                    type="number"
                    value={formData.minimum_rental_days}
                    onChange={(e) => setFormData({ ...formData, minimum_rental_days: e.target.value })}
                    className="input input-bordered"
                    min="1"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Max Usage</span>
                  </label>
                  <input
                    type="number"
                    value={formData.max_usage}
                    onChange={(e) => setFormData({ ...formData, max_usage: e.target.value })}
                    className="input input-bordered"
                    min="1"
                    placeholder="Unlimited"
                  />
                </div>
              </div>

              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Deskripsi</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="textarea textarea-bordered"
                  rows={2}
                  placeholder="Diskon 10% untuk kategori camping"
                />
              </div>

              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Applicable To</span>
                </label>
                <select
                  value={formData.applicable_to}
                  onChange={(e) => setFormData({ ...formData, applicable_to: e.target.value })}
                  className="select select-bordered"
                >
                  <option value="all">All Items</option>
                  <option value="category">Specific Category</option>
                  <option value="item">Specific Item</option>
                </select>
              </div>

              {(formData.applicable_to === 'category' || formData.applicable_to === 'item') && (
                <div className="form-control mt-4">
                  <label className="label">
                    <span className="label-text">
                      {formData.applicable_to === 'category' ? 'Category ID' : 'Item ID'}
                    </span>
                  </label>
                  <input
                    type="number"
                    value={formData.applicable_id}
                    onChange={(e) => setFormData({ ...formData, applicable_id: e.target.value })}
                    className="input input-bordered"
                    min="1"
                  />
                </div>
              )}

              <div className="modal-action">
                <button type="button" onClick={() => setShowModal(false)} className="btn">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCoupon ? 'Update' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
