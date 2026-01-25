import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";
import { Badge } from "../components/Common/Badge";
import { useAuth } from "../hooks/useAuth";
import type { Item } from "../api";
import { getApiBaseUrl } from "../hooks";
import { formatPrice } from "../lib/utils";

type CartItem = { item: Item; quantity: number };

export default function ItemDetailPage() {
  const { client } = useAuth();
  const navigate = useNavigate();
  const { uuid } = useParams<{ uuid: string }>();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const baseUrl = useMemo(() => getApiBaseUrl().replace("/api/v1", ""), []);

  useEffect(() => {
    if (!uuid) return;
    (async () => {
      try {
        setLoading(true);
        const res = await client.getItemByUuid(uuid);
        setItem(res.data ?? null);
        if (!res.data) {
          setError("Produk tidak ditemukan");
        }
      } catch (e) {
        setError("Gagal memuat detail produk");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [uuid, client]);

  const imageUrl = (item: Item) => {
    return `${baseUrl}/storage/items/${item.id}/image.png`;
  };

  const addToCart = () => {
    if (item) {
      navigate(`/rental?item_uuid=${item.uuid}&openCart=1`);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-base-100 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="w-full bg-base-100">
        <section className="bg-black text-white py-12">
          <Container>
            <h1 className="text-4xl font-bold">Detail Produk</h1>
          </Container>
        </section>
        <section className="py-10 bg-base-100">
          <Container>
            <div className="text-center py-20">
              <p className="text-error mb-4">{error || "Produk tidak ditemukan"}</p>
              <button className="btn btn-primary" onClick={() => navigate("/rental")}>
                Kembali ke Produk
              </button>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full bg-base-100">
      {/* Hero Section */}
      <section className="bg-black text-white py-12">
        <Container>
          <div className="flex flex-col gap-3">
            <button
              className="btn btn-ghost btn-sm text-white w-fit mb-2"
              onClick={() => navigate("/rental")}
            >
              ← Kembali
            </button>
            <h1 className="text-4xl font-bold">{item.name}</h1>
            {item.category && <p className="text-lg text-white/80">{item.category.name}</p>}
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 bg-base-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Image */}
            <div className="lg:col-span-1">
              <Card className="overflow-hidden">
                <img
                  src={imageUrl(item)}
                  alt={item.name}
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop";
                  }}
                />
              </Card>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Status & Price */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 flex-wrap">
                  {item.category && <Badge text={item.category.name} variant="primary" />}
                  {item.quantity_available === 0 && (
                    <Badge text="Habis" variant="error" />
                  )}
                  {item.quantity_available > 0 && (
                    <Badge text={`Stok: ${item.quantity_available}`} variant="success" />
                  )}
                </div>

                <div>
                  <p className="text-sm text-base-content/60 mb-1">Harga Sewa Per Hari</p>
                  <p className="text-4xl font-bold">{formatPrice(item.rental_price_per_day)}</p>
                </div>
              </div>

              {/* Brand */}
              {item.brand && (
                <div className="divider my-0">
                  <p className="text-sm">
                    <span className="text-base-content/60">Brand:</span>{" "}
                    <span className="font-semibold">{item.brand.name}</span>
                  </p>
                </div>
              )}

              {/* Description */}
              {item.description && (
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">Deskripsi</h3>
                  <p className="text-base-content/80 leading-relaxed">{item.description}</p>
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Jumlah</label>
                  <div className="flex items-center gap-3">
                    <button
                      className="btn btn-sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={item.quantity_available}
                      className="input input-bordered input-sm w-20 text-center rounded-none"
                      value={quantity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setQuantity(
                          Math.max(1, Math.min(val, item.quantity_available))
                        );
                      }}
                    />
                    <button
                      className="btn btn-sm"
                      onClick={() =>
                        setQuantity(Math.min(quantity + 1, item.quantity_available))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="btn btn-primary w-full"
                  disabled={item.quantity_available === 0}
                  onClick={addToCart}
                >
                  Tambah ke Cart
                </button>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-base-200">
                <div>
                  <p className="text-xs text-base-content/60 mb-1">Stok Tersedia</p>
                  <p className="text-2xl font-bold text-primary">
                    {item.quantity_available}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-base-content/60 mb-1">Total Stok</p>
                  <p className="text-lg font-semibold">
                    {item.quantity_total}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
