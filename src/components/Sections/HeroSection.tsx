import { Container } from "../Common/Container";
import { Badge } from "../Common/Badge";

export function HeroSection() {
  return (
    <section className="bg-gray-50 py-20 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <Badge text="Premium Outdoor Gear" variant="primary" />
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Sewa Perlengkapan Outdoor Berkualitas
              </h1>
              <p className="text-xl text-gray-600">
                Jelajahi alam dengan peralatan terbaik. Kami menyediakan perlengkapan outdoor premium dengan harga terjangkau dan layanan terpercaya.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="btn btn-primary rounded-none text-lg px-8 py-3">Lihat Katalog</button>
              <button className="btn btn-neutral rounded-none text-lg px-8 py-3">Hubungi Kami</button>
            </div>
            <div className="flex gap-8 pt-8">
              <div>
                <p className="text-3xl font-bold text-gray-900">2.5K+</p>
                <p className="text-gray-600">Pelanggan Puas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">4.8★</p>
                <p className="text-gray-600">Rating Google</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">500+</p>
                <p className="text-gray-600">Produk Tersedia</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop"
              alt="Outdoor Adventure"
              className="rounded-none shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-none p-6 shadow-lg border border-gray-200 max-w-xs">
              <p className="text-sm font-semibold text-gray-900 mb-2">Perlengkapan Terlengkap</p>
              <p className="text-xs text-gray-600">Camping, hiking, trekking, dan outdoor lainnya</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
