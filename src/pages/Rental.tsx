import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";
import { Badge } from "../components/Common/Badge";
import { useAuth } from "../hooks/useAuth";
import type { Item, Category } from "../api";
import { getApiBaseUrl } from "../hooks";
import { formatPrice } from "../lib/utils";

type CartItem = { item: Item; quantity: number };

export default function RentalPage() {
  const { client, token } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [rentalDate, setRentalDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const baseUrl = useMemo(() => getApiBaseUrl().replace("/api/v1", ""), []);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const [itemRes, categoryRes] = await Promise.all([
          client.getItems(),
          client.getCategories(),
        ]);
        setItems(itemRes.data ?? []);
        setCategories(categoryRes.data ?? []);
      } catch (e) {
        setError("Gagal memuat produk.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [client]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category?.id === Number(selectedCategory);
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, search, selectedCategory]);

  const addToCart = useCallback((item: Item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => c.item.id === item.id ? { ...c, quantity: Math.min(c.quantity + 1, item.quantity_available) } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((itemId: number, qty: number) => {
    setCart((prev) => prev.map((c) => c.item.id === itemId ? { ...c, quantity: Math.max(1, Math.min(qty, c.item.quantity_available)) } : c));
  }, []);

  const removeFromCart = useCallback((itemId: number) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  }, []);

  useEffect(() => {
    if (items.length === 0) return;
    const uuid = searchParams.get("item_uuid");
    if (uuid) {
      const found = items.find((i) => i.uuid === uuid);
      if (found) {
        addToCart(found);
        if (searchParams.get("openCart") === "1") setCartOpen(true);
      }
    }
  }, [addToCart, items, searchParams]);

  const minDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, c) => sum + c.item.rental_price_per_day * c.quantity, 0);
  }, [cart]);

  const imageUrl = (item: Item) => {
    return `${baseUrl}/storage/items/${item.id}/image.png`;
  };

  const checkout = async () => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    if (!rentalDate || !returnDate) {
      setError("Isi tanggal sewa dan kembali.");
      return;
    }
    if (cart.length === 0) {
      setError("Cart kosong.");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      const payload = {
        rental_date: rentalDate,
        return_due_date: returnDate,
        items: cart.map((c) => ({ item_uuid: c.item.uuid, quantity: c.quantity })),
        notes: notes || undefined,
      };
      const res = await client.createRental(payload);
      if (res.data) {
        setCart([]);
        // Redirect ke halaman pembayaran
        setTimeout(() => {
          navigate(`/payment/${res.data.uuid}`, { replace: true });
        }, 500);
      }
    } catch (e) {
      console.error(e);
      setError("Pemesanan gagal. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-base-100">
      {/* Hero Section */}
      <section className="bg-black text-white py-12">
        <Container>
          <div className="flex flex-col gap-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Produk</p>
            <div>
              <h1 className="text-4xl font-bold">Sewa Perlengkapan Outdoor</h1>
              <p className="text-lg text-white/80">Data langsung dari backend terbaru, siap dipesan.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-10 bg-base-100">
        <Container>
          {/* Cart Button */}
          <div className="mb-6 flex justify-end">
            <button
              className="btn btn-primary gap-2"
              onClick={() => setCartOpen(true)}
            >
              <span className="badge badge-sm badge-neutral">{cart.length}</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386a1.125 1.125 0 0 1 1.08.836l.383 1.531M7.5 14.25a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm9 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM7.5 14.25h9.75m-11.25-3h12.141a1.125 1.125 0 0 0 1.089-.85l1.263-5.05A.375.375 0 0 0 20.118 4.5H5.099" />
              </svg>
              Cart
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1 space-y-6">
              <Card className="p-4 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Cari produk</h3>
                  <input
                    type="text"
                    className="input input-bordered rounded-none w-full mt-2"
                    placeholder="Cari nama produk"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Kategori</h3>
                  <div className="flex flex-col gap-2">
                    <button
                      className={`btn btn-sm justify-start rounded-none ${selectedCategory === "all" ? "btn-primary" : "btn-ghost"}`}
                      onClick={() => setSelectedCategory("all")}
                    >
                      Semua
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        className={`btn btn-sm justify-start rounded-none ${selectedCategory === String(cat.id) ? "btn-primary" : "btn-ghost"}`}
                        onClick={() => setSelectedCategory(String(cat.id))}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="cursor-pointer"
                  onClick={() => navigate(`/items/${item.uuid}`)}
                >
                  <Card className="overflow-hidden group h-full">
                    <div className="relative w-full aspect-square overflow-hidden bg-base-200">
                      <img
                        src={imageUrl(item)}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop";
                        }}
                      />
                      {item.quantity_available === 0 && (
                        <div className="badge badge-error absolute top-3 right-3">Habis</div>
                      )}
                    </div>
                    <div className="p-4 space-y-2">
                    {item.category && <Badge text={item.category.name} variant="primary" />}
                    <h3 className="font-bold text-lg line-clamp-1">{item.name}</h3>
                    {item.brand && <p className="text-xs text-base-content/60">Brand: {item.brand.name}</p>}
                    {item.description && <p className="text-sm text-base-content/70 line-clamp-2">{item.description}</p>}
                    <div className="flex items-center justify-between pt-2 border-t border-base-200">
                      <div>
                        <p className="text-xs text-base-content/60">Harga / hari</p>
                        <p className="text-xl font-bold">{formatPrice(item.rental_price_per_day)}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link to={`/items/${item.uuid}`} className="btn btn-sm btn-ghost cursor-pointer" onClick={(e) => e.stopPropagation()}>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12H9m9-11.25h.008v.008h-.008V2.25m-9 6h.008v.008H9V8.25" />
                          </svg>
                        </Link>
                        <button
                          className="btn btn-sm btn-primary cursor-pointer"
                          disabled={item.quantity_available === 0}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(item);
                          }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
                </div>
              ))}
              {filteredItems.length === 0 && !loading && (
                <div className="col-span-full py-20 text-center">
                  <p className="text-base-content/50 italic">Produk tidak ditemukan.</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Cart Drawer / Modal */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-end" onClick={() => setCartOpen(false)}>
          <div
            className="bg-base-100 w-full max-w-md h-full shadow-2xl p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Cart</h3>
              <button className="btn btn-sm btn-ghost" onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div className="space-y-3 max-h-[40vh] overflow-auto pr-1">
              {cart.length === 0 && <p className="text-sm text-base-content/60">Belum ada item.</p>}
              {cart.map(({ item, quantity }) => (
                <div key={item.id} className="border border-base-300 p-3 rounded-lg">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-semibold leading-tight">{item.name}</p>
                      <p className="text-xs text-base-content/60">Stok: {item.quantity_available}</p>
                    </div>
                    <button className="btn btn-xs btn-ghost text-error" onClick={() => removeFromCart(item.id)}>Hapus</button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-sm font-semibold">{formatPrice(item.rental_price_per_day)}/hari</p>
                    <div className="flex items-center gap-2">
                      <button className="btn btn-xs" onClick={() => updateQty(item.id, quantity - 1)}>-</button>
                      <input
                        type="number"
                        min={1}
                        className="input input-bordered input-xs w-12 text-center rounded-none"
                        value={quantity}
                        onChange={(e) => updateQty(item.id, Number(e.target.value))}
                      />
                      <button className="btn btn-xs" onClick={() => updateQty(item.id, quantity + 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-base-300 pt-3 space-y-3 mt-4">
              <div className="flex items-center justify-between text-sm">
                <span>Total per hari</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-xs font-bold text-base-content/70">Tanggal mulai</label>
                  <input type="date" className="input input-bordered rounded-none w-full" min={minDate} value={rentalDate} onChange={(e) => setRentalDate(e.target.value)} />
                  <p className="text-xs text-base-content/50 mt-1">Minimal hari besok</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-base-content/70">Tanggal kembali</label>
                  <input type="date" className="input input-bordered rounded-none w-full" min={minDate} value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-base-content/70">Catatan (opsional)</label>
                  <textarea className="textarea textarea-bordered rounded-none w-full" value={notes} onChange={(e) => setNotes(e.target.value)} />
                </div>
              </div>
              {error && <p className="text-sm text-error font-medium bg-error/10 p-2 rounded">{error}</p>}
              <button className="btn btn-primary w-full" onClick={checkout} disabled={loading || cart.length === 0}>
                {loading ? <span className="loading loading-spinner"></span> : "Buat Pesanan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}