import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";
import { Badge } from "../components/Common/Badge";

const products = [
  {
    id: 1,
    name: "Tenda Camping 4 Orang",
    category: "Camping",
    price: 150000,
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=300&h=300&fit=crop",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Sleeping Bag Premium",
    category: "Sleeping",
    price: 95000,
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=300&h=300&fit=crop",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Backpack 60L",
    category: "Backpack",
    price: 120000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Hiking Boot Professional",
    category: "Footwear",
    price: 110000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    rating: 4.9,
  },
  {
    id: 5,
    name: "Cooking Set Portable",
    category: "Cooking",
    price: 85000,
    image: "https://images.unsplash.com/photo-1556910103-1c02745aefb4?w=300&h=300&fit=crop",
    rating: 4.6,
  },
  {
    id: 6,
    name: "Headlamp LED",
    category: "Lighting",
    price: 65000,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
    rating: 4.8,
  },
  {
    id: 7,
    name: "Rope & Harness Set",
    category: "Climbing",
    price: 140000,
    image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=300&fit=crop",
    rating: 4.9,
  },
  {
    id: 8,
    name: "Water Filter",
    category: "Water",
    price: 75000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
    rating: 4.7,
  },
];

const categories = ["Semua", "Camping", "Sleeping", "Backpack", "Footwear", "Cooking", "Lighting", "Climbing", "Water"];

const steps = [
  {
    number: 1,
    title: "Pilih Produk",
    description: "Jelajahi katalog lengkap kami dan pilih perlengkapan yang Anda butuhkan",
  },
  {
    number: 2,
    title: "Pesan Online",
    description: "Pesan melalui website atau aplikasi kami dengan mudah dan cepat",
  },
  {
    number: 3,
    title: "Konfirmasi & Bayar",
    description: "Konfirmasi pesanan dan lakukan pembayaran melalui berbagai metode",
  },
  {
    number: 4,
    title: "Ambil/Terima Barang",
    description: "Ambil barang di toko kami atau terima melalui pengiriman ke rumah",
  },
  {
    number: 5,
    title: "Gunakan & Nikmati",
    description: "Gunakan perlengkapan Anda untuk petualangan yang tak terlupakan",
  },
  {
    number: 6,
    title: "Kembalikan",
    description: "Kembalikan barang dalam kondisi baik sesuai jadwal yang ditentukan",
  },
];

export default function RentalPage() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150000]);
  const [mode, setMode] = useState<"sewa" | "beli">(() => {
    const modeParam = searchParams.get("mode");
    return modeParam === "beli" ? "beli" : "sewa";
  });

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === "Semua" || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <Container>
          <h1 className="text-4xl font-bold mb-4">
            {mode === "sewa" ? "Sewa Perlengkapan Outdoor" : "Beli Perlengkapan Outdoor"}
          </h1>
          <p className="text-xl opacity-90">Ribuan produk berkualitas dengan harga terjangkau untuk petualangan Anda</p>
        </Container>
      </section>

      {/* Toggle Section */}
      <section className="bg-white border-b border-gray-200 py-4">
        <Container>
          <div className="flex justify-center gap-0">
            <button
              onClick={() => setMode("sewa")}
              className={`px-6 py-3 font-semibold transition-colors rounded-none border-b-2 ${
                mode === "sewa"
                  ? "border-b-black text-black bg-white"
                  : "border-b-gray-300 text-gray-600 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              Sewa
            </button>
            <button
              onClick={() => setMode("beli")}
              className={`px-6 py-3 font-semibold transition-colors rounded-none border-b-2 ${
                mode === "beli"
                  ? "border-b-black text-black bg-white"
                  : "border-b-gray-300 text-gray-600 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              Beli
            </button>
          </div>
        </Container>
      </section>

      {/* Filter & Products Section */}
      <section className="py-12 bg-gray-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filter */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-20">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Filter</h3>

                {/* Category Filter */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-3">Kategori</h4>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-none border transition-colors ${
                          selectedCategory === cat
                            ? "bg-black text-white border-black"
                            : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Harga</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">Min: Rp {priceRange[0].toLocaleString()}</label>
                      <input
                        type="range"
                        min="0"
                        max="150000"
                        step="10000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">Max: Rp {priceRange[1].toLocaleString()}</label>
                      <input
                        type="range"
                        min="0"
                        max="150000"
                        step="10000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-gray-600">Menampilkan {filteredProducts.length} produk</p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden group cursor-pointer">
                      <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded-none text-xs font-semibold">
                          ★ {product.rating}
                        </div>
                      </div>
                      <div className="p-4">
                        <Badge text={product.category} variant="primary" />
                        <h3 className="font-bold text-gray-900 my-2 line-clamp-2">{product.name}</h3>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                          <p className="text-2xl font-bold text-gray-900">Rp {(product.price / 1000).toFixed(0)}K</p>
                          <button className="bg-black hover:bg-gray-900 text-white p-2 rounded-none transition-colors border border-black">
                            {mode === "sewa" ? "Sewa" : "Beli"}
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">Tidak ada produk yang sesuai dengan filter</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* How to Rent Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {mode === "sewa" ? "Cara Sewa Perlengkapan" : "Cara Membeli Perlengkapan"}
            </h2>
            <p className="text-xl text-gray-600">Proses yang mudah dan cepat dalam 6 langkah sederhana</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <Card key={step.number} className="p-8 text-center">
                <div className="text-5xl font-bold text-gray-900 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Terms & Conditions Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Syarat & Ketentuan</h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Persyaratan Penyewaan</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Usia minimal 18 tahun dengan KTP/SIM yang masih berlaku</li>
                  <li>✓ Membayar deposit sebesar 20-30% dari harga sewa</li>
                  <li>✓ Menandatangani perjanjian sewa</li>
                  <li>✓ Nomor telepon dan alamat yang dapat dihubungi</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Tanggung Jawab Penyewa</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Menjaga kondisi barang selama periode sewa</li>
                  <li>✓ Mengembalikan barang tepat waktu sesuai jadwal</li>
                  <li>✓ Membayar biaya tambahan jika terjadi kerusakan atau kehilangan</li>
                  <li>✓ Menggunakan barang sesuai dengan panduan yang diberikan</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Kebijakan Pembatalan</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Pembatalan 7 hari sebelumnya: Deposit 100% dikembalikan</li>
                  <li>✓ Pembatalan 3-7 hari sebelumnya: Deposit 50% dikembalikan</li>
                  <li>✓ Pembatalan kurang dari 3 hari: Deposit tidak dikembalikan</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">4. Asuransi & Perlindungan</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Setiap penyewaan mencakup asuransi dasar</li>
                  <li>✓ Kerusakan akibat penggunaan normal tidak dikenakan biaya tambahan</li>
                  <li>✓ Kehilangan atau kerusakan berat: Biaya penggantian penuh</li>
                </ul>
              </div>

              <div className="bg-gray-100 border border-gray-300 rounded-none p-6">
                <p className="text-gray-700">
                  <strong>Catatan:</strong> Dengan menyewa barang dari Outdoor Rent, Anda setuju mematuhi semua syarat dan ketentuan di atas. 
                  Jika ada pertanyaan, silakan hubungi tim customer service kami.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
