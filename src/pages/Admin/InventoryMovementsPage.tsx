import React, { useEffect, useState } from 'react';
import { ApiClient, type InventoryMovement } from '../../api';

const api = new ApiClient(import.meta.env.BUN_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1');

interface InventoryStatistics {
  total_movements: number;
  total_items_affected: number;
  movements_by_source: Record<string, number>;
  recent_movements: InventoryMovement[];
}

export default function InventoryMovementsPage() {
  const [movements, setMovements] = useState<InventoryMovement[]>([]);
  const [statistics, setStatistics] = useState<InventoryStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterSource, setFilterSource] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) api.setToken(token);
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [movementsRes] = await Promise.all([
        api.getInventoryMovements(),
      ]);
      setMovements(movementsRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMovements = movements
    .filter(m => filterSource === 'all' || m.type === filterSource)
    .sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'in': 'Masuk',
      'out': 'Keluar',
      'adjustment': 'Penyesuaian',
    };
    return labels[type] || type;
  };

  const getTypeBadge = (type: string) => {
    const badges: Record<string, string> = {
      'in': 'badge-success',
      'out': 'badge-error',
      'adjustment': 'badge-warning',
    };
    return badges[type] || 'badge-info';
  };

  const calculateTotalByType = (type: string) => {
    return movements
      .filter(m => m.type === type)
      .reduce((sum, m) => sum + m.quantity, 0);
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
        <h1 className="text-3xl font-bold">Inventory Movements</h1>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Total Movements</div>
            <div className="stat-value text-primary">{movements.length}</div>
            <div className="stat-desc">Semua pergerakan</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Stock In</div>
            <div className="stat-value text-success">{calculateTotalByType('in')}</div>
            <div className="stat-desc">Total barang masuk</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Stock Out</div>
            <div className="stat-value text-error">{calculateTotalByType('out')}</div>
            <div className="stat-desc">Total barang keluar</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Adjustments</div>
            <div className="stat-value text-warning">{calculateTotalByType('adjustment')}</div>
            <div className="stat-desc">Penyesuaian stok</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Filter by Type</span>
          </label>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="select select-bordered"
          >
            <option value="all">Semua</option>
            <option value="in">Stock In</option>
            <option value="out">Stock Out</option>
            <option value="adjustment">Adjustment</option>
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Sort by Date</span>
          </label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            className="select select-bordered"
          >
            <option value="desc">Terbaru</option>
            <option value="asc">Terlama</option>
          </select>
        </div>
      </div>

      {/* Movements Table */}
      <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Tanggal</th>
              <th>Item</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {filteredMovements.map((movement, index) => (
              <tr key={movement.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="text-sm">
                    {new Date(movement.created_at).toLocaleDateString('id-ID', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(movement.created_at).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </td>
                <td>
                  <div className="font-semibold">
                    {movement.item?.name || `Item #${movement.item_id}`}
                  </div>
                  <div className="text-xs text-gray-500">
                    UUID: {movement.uuid.slice(0, 8)}...
                  </div>
                </td>
                <td>
                  <span className={`badge ${getTypeBadge(movement.type)}`}>
                    {getTypeLabel(movement.type)}
                  </span>
                </td>
                <td>
                  <span className={`font-semibold ${
                    movement.type === 'in' ? 'text-success' : 
                    movement.type === 'out' ? 'text-error' : 
                    'text-warning'
                  }`}>
                    {movement.type === 'in' ? '+' : movement.type === 'out' ? '-' : '±'}
                    {Math.abs(movement.quantity)}
                  </span>
                </td>
                <td>
                  <div className="text-sm max-w-xs truncate">
                    {movement.notes || '-'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredMovements.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            {filterSource === 'all' 
              ? 'Belum ada pergerakan inventory.' 
              : `Tidak ada pergerakan dengan tipe "${getTypeLabel(filterSource)}".`
            }
          </p>
        </div>
      )}

      {/* Info Box */}
      <div className="alert alert-info mt-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <div>
          <h3 className="font-bold">Audit Trail</h3>
          <div className="text-sm">
            Halaman ini menampilkan riwayat lengkap pergerakan inventory. Data bersifat read-only untuk menjaga integritas audit trail.
            Pergerakan inventory tercatat secara otomatis dari transaksi rental, return, reservasi, dan adjustment manual.
          </div>
        </div>
      </div>
    </div>
  );
}
