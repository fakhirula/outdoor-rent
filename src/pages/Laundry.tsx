import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";

const benefits = [
  {
    icon: "◆",
    title: "Pembersihan Profesional",
    description: "Teknologi pembersihan terkini dengan hasil yang memuaskan",
  },
  {
    icon: "⬢",
    title: "Pengerjaan Cepat",
    description: "Layanan express 24 jam untuk kebutuhan mendesak Anda",
  },
  {
    icon: "⬛",
    title: "Perlindungan Barang",
    description: "Asuransi lengkap untuk setiap item yang dicuci",
  },
  {
    icon: "▣",
    title: "Ramah Lingkungan",
    description: "Menggunakan detergen eco-friendly yang aman untuk lingkungan",
  },
  {
    icon: "▤",
    title: "Antar Jemput Gratis",
    description: "Layanan gratis untuk area Depok dan sekitarnya",
  },
  {
    icon: "✦",
    title: "Harga Kompetitif",
    description: "Harga terbaik dengan kualitas yang tidak tertandingi",
  },
];

const priceList = [
  { category: "Jaket & Hoodie", price: "Rp 35.000", description: "Per item" },
  { category: "Celana Panjang", price: "Rp 25.000", description: "Per item" },
  { category: "Kaos & Kemeja", price: "Rp 15.000", description: "Per item" },
  { category: "Celana Pendek", price: "Rp 12.000", description: "Per item" },
  { category: "Sleeping Bag", price: "Rp 50.000", description: "Per item" },
  { category: "Tenda", price: "Rp 100.000", description: "Per item" },
  { category: "Tas/Backpack", price: "Rp 45.000", description: "Per item" },
  { category: "Sepatu & Boot", price: "Rp 40.000", description: "Per pasang" },
  { category: "Sarung Tangan", price: "Rp 15.000", description: "Per pasang" },
  { category: "Topi & Beanie", price: "Rp 12.000", description: "Per item" },
];

export default function LaundryPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <Container>
          <h1 className="text-4xl font-bold mb-4">Layanan Laundry Perlengkapan Outdoor</h1>
          <p className="text-xl opacity-90">Bersihkan dan rawat perlengkapan outdoor Anda dengan profesional</p>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Keuntungan Laundry di Kami</h2>
            <p className="text-xl text-gray-600">Layanan lengkap dengan standar internasional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-8 text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Price List Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Daftar Harga Laundry</h2>
              <p className="text-xl text-gray-600">Harga transparan tanpa biaya tersembunyi</p>
            </div>

            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-black text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Kategori Barang</th>
                      <th className="px-6 py-4 text-center font-semibold">Harga</th>
                      <th className="px-6 py-4 text-right font-semibold">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {priceList.map((item, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="px-6 py-4 font-semibold text-gray-900">{item.category}</td>
                        <td className="px-6 py-4 text-center text-gray-900 font-bold text-lg">{item.price}</td>
                        <td className="px-6 py-4 text-right text-gray-600 text-sm">{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Additional Services */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-6 border-l-4 border-l-black">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Paket Bundel</h3>
                <p className="text-gray-600 mb-4">Hemat hingga 20% dengan paket laundry bundel</p>
                <p className="text-sm text-gray-500">Minimal 5 item untuk mendapatkan diskon</p>
              </Card>

              <Card className="p-6 border-l-4 border-l-black">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Express Service</h3>
                <p className="text-gray-600 mb-4">Tambahan Rp 25.000 untuk pengerjaan 24 jam</p>
                <p className="text-sm text-gray-500">Tersedia setiap hari tanpa istirahat</p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Cara Menggunakan Layanan Laundry</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-4">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Hubungi Kami</h3>
              <p className="text-gray-600 text-sm">WhatsApp atau telepon untuk pemesanan</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-4">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Antar Barang</h3>
              <p className="text-gray-600 text-sm">Kami jemput atau Anda bawa ke toko</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-4">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Proses Laundry</h3>
              <p className="text-gray-600 text-sm">Dibersihkan dengan teliti dan profesional</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 mb-4">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Terima Barang</h3>
              <p className="text-gray-600 text-sm">Barang siap diambil atau kami antar</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
