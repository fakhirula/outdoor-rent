import React, { useEffect, useState } from 'react';
import { ApiClient, type BankAccount } from '../../api';

const api = new ApiClient(import.meta.env.BUN_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1');

export default function BankAccountsPage() {
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(null);
  
  const [formData, setFormData] = useState({
    account_name: '',
    bank_name: '',
    account_number: '',
    is_active: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.setToken(token);
    loadBankAccounts();
  }, []);

  const loadBankAccounts = async () => {
    try {
      setLoading(true);
      const res = await api.getBankAccounts();
      setBankAccounts(res.data);
    } catch (error) {
      console.error('Failed to load bank accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAccount) {
        await api.updateBankAccount(editingAccount.uuid, formData);
      } else {
        await api.createBankAccount(formData);
      }

      setShowModal(false);
      resetForm();
      loadBankAccounts();
    } catch (error) {
      console.error('Failed to save bank account:', error);
      alert('Gagal menyimpan akun bank');
    }
  };

  const handleDelete = async (uuid: string) => {
    if (!confirm('Yakin ingin menghapus akun bank ini?')) return;
    
    try {
      await api.deleteBankAccount(uuid);
      loadBankAccounts();
    } catch (error) {
      console.error('Failed to delete bank account:', error);
      alert('Gagal menghapus akun bank');
    }
  };

  const handleToggleStatus = async (account: BankAccount) => {
    try {
      await api.updateBankAccount(account.uuid, {
        ...account,
        is_active: !account.is_active,
      });
      loadBankAccounts();
    } catch (error) {
      console.error('Failed to toggle status:', error);
      alert('Gagal mengubah status akun bank');
    }
  };

  const openCreateModal = () => {
    setEditingAccount(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (account: BankAccount) => {
    setEditingAccount(account);
    setFormData({
      account_name: account.account_name,
      bank_name: account.bank_name,
      account_number: account.account_number,
      is_active: account.is_active,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      account_name: '',
      bank_name: '',
      account_number: '',
      is_active: true,
    });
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
        <h1 className="text-3xl font-bold">Bank Accounts</h1>
        <button onClick={openCreateModal} className="btn btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Akun Bank
        </button>
      </div>

      <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Bank</th>
              <th>Nama Akun</th>
              <th>Nomor Rekening</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bankAccounts.map((account, index) => (
              <tr key={account.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="font-semibold">{account.bank_name}</div>
                </td>
                <td>{account.account_name}</td>
                <td>
                  <code className="text-sm">{account.account_number}</code>
                </td>
                <td>
                  <button
                    onClick={() => handleToggleStatus(account)}
                    className={`badge cursor-pointer ${
                      account.is_active ? 'badge-success' : 'badge-error'
                    }`}
                  >
                    {account.is_active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(account)}
                      className="btn btn-sm btn-outline btn-warning"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(account.uuid)}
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

      {bankAccounts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Belum ada akun bank. Klik "Tambah Akun Bank" untuk menambah rekening.</p>
        </div>
      )}

      {/* Modal Create/Edit */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">
              {editingAccount ? 'Edit Akun Bank' : 'Tambah Akun Bank Baru'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Nama Bank *</span>
                </label>
                <input
                  type="text"
                  value={formData.bank_name}
                  onChange={(e) => setFormData({ ...formData, bank_name: e.target.value })}
                  className="input input-bordered"
                  placeholder="contoh: BCA, Mandiri, BRI"
                  required
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Nama Pemilik Rekening *</span>
                </label>
                <input
                  type="text"
                  value={formData.account_name}
                  onChange={(e) => setFormData({ ...formData, account_name: e.target.value })}
                  className="input input-bordered"
                  placeholder="contoh: PT Outdoor Rent Indonesia"
                  required
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Nomor Rekening *</span>
                </label>
                <input
                  type="text"
                  value={formData.account_number}
                  onChange={(e) => setFormData({ ...formData, account_number: e.target.value })}
                  className="input input-bordered"
                  placeholder="contoh: 1234567890"
                  required
                />
              </div>

              <div className="form-control mb-4">
                <label className="label cursor-pointer">
                  <span className="label-text">Aktifkan Akun</span>
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="toggle toggle-success"
                  />
                </label>
              </div>

              <div className="modal-action">
                <button type="button" onClick={() => setShowModal(false)} className="btn">
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingAccount ? 'Update' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
