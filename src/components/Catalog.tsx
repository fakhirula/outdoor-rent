import { useEffect, useState } from "react";
import type { ApiClient, Item } from '../api';
import { getApiBaseUrl } from '../hooks';
import { formatPrice } from '../lib/utils';

export function Catalog({ client, onSelect }: { client: ApiClient; onSelect: (item: Item) => void }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const baseUrl = getApiBaseUrl();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await client.getItems();
        setItems(res.data);
      } catch (e) {
        setError(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [client]);

  const getImageUrl = (itemId: number) => {
    // Try to use storage path - adjust if backend stores image differently
    return `${baseUrl.replace('/api/v1', '')}/storage/items/${itemId}/image.png`;
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">Outdoor Gear Rental</h1>
        <p className="text-xl text-gray-600">Premium equipment for your next adventure</p>
      </div>

      {loading && (
        <div className="flex justify-center py-12">
          <div className="text-center">
            <div className="inline-block">
              <div className="animate-spin h-8 w-8 border-4 border-gray-300 border-t-black rounded-none"></div>
            </div>
            <p className="mt-2 text-gray-700">Loading products…</p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-gray-100 border border-gray-300 rounded-none p-4">
          <p className="text-gray-900">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(item => (
          <article
            key={item.id}
            className="group card bg-base-100 rounded-none shadow overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
            onClick={() => onSelect(item)}
          >
            {/* Image Container */}
            <div className="relative w-full aspect-square overflow-hidden bg-base-200">
              <img
                src={getImageUrl(item.id)}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop`;
                }}
              />
              {item.status !== 'active' && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white font-semibold">{item.status}</span>
                </div>
              )}
              {item.quantity_available === 0 && (
                <div className="absolute top-3 right-3 badge badge-error rounded-none">Out of Stock</div>
              )}
              {item.quantity_available > 0 && item.quantity_available <= 3 && (
                <div className="absolute top-3 right-3 badge badge-warning rounded-none">Only {item.quantity_available} left</div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              {item.category && (
                <p className="text-xs font-semibold text-gray-800 mb-2 uppercase tracking-wider">
                  {item.category.name}
                </p>
              )}
              <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-black transition-colors">
                {item.name}
              </h3>
              {item.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
              )}

              {/* Price and Stock */}
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Per day</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatPrice(item.rental_price_per_day)}
                  </p>
                </div>
                <p className="text-xs text-gray-500 text-right">
                  <span className="text-gray-700 font-semibold">{item.quantity_available}</span>
                  <br />
                  available
                </p>
              </div>

              {/* Book Button */}
              <button
                className={`btn btn-primary rounded-none w-full ${item.quantity_available === 0 ? 'btn-disabled' : ''}`}
                disabled={item.quantity_available === 0}
              >
                {item.quantity_available > 0 ? 'Book Now' : 'Unavailable'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {items.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products available</p>
        </div>
      )}
    </section>
  );
}
