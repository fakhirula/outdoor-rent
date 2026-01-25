import { Container } from "../Common/Container";

export function AboutSection() {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=500&fit=crop"
              alt="Tentang Kami"
              className="rounded-none shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang Outdoor Rent</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Outdoor Rent adalah platform terpercaya untuk menyewa perlengkapan outdoor berkualitas tinggi. Sejak 2020, kami telah membantu ribuan petualang mewujudkan impian mereka dengan menyediakan peralatan terbaik dengan harga terjangkau.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Kami percaya bahwa setiap orang berhak menikmati keindahan alam tanpa harus mengeluarkan biaya besar untuk membeli peralatan. Itulah mengapa kami menawarkan solusi sewa yang fleksibel dan terjangkau.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Dengan jaringan toko di berbagai kota dan website terpercaya, kami memastikan setiap pelanggan mendapatkan pengalaman terbaik.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-gray-900">6+</p>
                <p className="text-gray-600">Tahun Pengalaman</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">15+</p>
                <p className="text-gray-600">Kota Terjangkau</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">100%</p>
                <p className="text-gray-600">Aman Terjamin</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
