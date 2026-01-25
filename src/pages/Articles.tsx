import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";

const articles = [
  {
    id: 1,
    title: "Panduan Lengkap Memilih Tenda Camping yang Tepat",
    category: "Panduan",
    date: "25 Januari 2025",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=300&fit=crop",
    excerpt: "Memilih tenda yang tepat sangat penting untuk kenyamanan Anda saat camping. Pelajari faktor-faktor penting yang harus dipertimbangkan...",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Tips Keselamatan Hiking untuk Pemula",
    category: "Tips",
    date: "20 Januari 2025",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    excerpt: "Hiking bisa menjadi aktivitas yang menyenangkan dan aman jika Anda mengikuti panduan keselamatan ini. Berikut tips penting untuk pemula...",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Cara Merawat Sleeping Bag Agar Awet",
    category: "Perawatan",
    date: "15 Januari 2025",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
    excerpt: "Sleeping bag adalah investasi penting untuk camping yang nyaman. Pelajari cara merawatnya agar tetap awet dan berfungsi optimal...",
    readTime: "4 min read",
  },
  {
    id: 4,
    title: "Destinasi Hiking Terbaik di Jawa Barat",
    category: "Destinasi",
    date: "10 Januari 2025",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    excerpt: "Jawa Barat memiliki banyak destinasi hiking yang menakjubkan. Dari gunung hingga air terjun, inilah rekomendasi kami untuk petualangan Anda...",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Makanan Terbaik untuk Camping & Hiking",
    category: "Tips",
    date: "5 Januari 2025",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    excerpt: "Memilih makanan yang tepat saat camping penting untuk energi dan kesehatan Anda. Berikut rekomendasi makanan praktis dan bergizi...",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Fotografi Outdoor: Tangkap Momen Indah Petualangan",
    category: "Fotografi",
    date: "1 Januari 2025",
    image: "https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=400&h=300&fit=crop",
    excerpt: "Pelajari cara mengambil foto outdoor yang menakjubkan dengan smartphone atau kamera profesional. Tips dan trik dari fotografer berpengalaman...",
    readTime: "8 min read",
  },
];

export default function ArticlesPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <Container>
          <h1 className="text-4xl font-bold mb-4">Blog & Artikel</h1>
          <p className="text-xl opacity-90">Tips, panduan, dan cerita dari komunitas outdoor kami</p>
        </Container>
      </section>

      {/* Articles Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="mb-12">
            <div className="flex flex-wrap gap-3">
              {["Semua", "Panduan", "Tips", "Perawatan", "Destinasi", "Fotografi"].map((cat) => (
                <button
                  key={cat}
                  className="px-4 py-2 rounded-none border border-gray-400 hover:bg-black hover:text-white transition-colors font-semibold text-gray-800"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Card key={article.id} className="overflow-hidden group cursor-pointer flex flex-col h-full">
                {/* Image */}
                <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-black text-white px-3 py-1 rounded-none text-xs font-semibold">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex gap-2 text-xs text-gray-500 mb-3">
                    <span>Tanggal: {article.date}</span>
                    <span>•</span>
                    <span>Durasi: {article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{article.excerpt}</p>

                  <a href="#" className="text-black font-semibold hover:text-gray-700 transition-colors">
                    Baca Selengkapnya →
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="bg-black text-white py-16">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Langgani Newsletter Kami</h2>
            <p className="text-lg opacity-90 mb-6">Dapatkan tips outdoor terbaru langsung ke email Anda</p>

            <form className="flex gap-3">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-3 rounded-none text-gray-900 focus:outline-none border border-white"
              />
              <button
                type="submit"
                className="bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-none font-semibold transition-colors border border-white"
              >
                Subscribe
              </button>
            </form>

            <p className="text-sm opacity-75 mt-4">Kami tidak akan spam. Hanya tips dan artikel menarik setiap minggu.</p>
          </div>
        </Container>
      </section>
    </div>
  );
}
