import { Container } from "../Common/Container";

const brands = [
  { name: "Coleman", logo: "🏕️" },
  { name: "The North Face", logo: "⛰️" },
  { name: "Decathlon", logo: "🎒" },
  { name: "Osprey", logo: "🧗" },
  { name: "Salomon", logo: "👟" },
  { name: "Arc'teryx", logo: "🪂" },
  { name: "Patagonia", logo: "🏔️" },
  { name: "MSR", logo: "⛺" },
];

export function BrandsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Brand Pilihan Kami</h2>
          <p className="text-xl text-gray-600">
            Kami hanya menyediakan perlengkapan dari brand-brand terpercaya dunia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {brand.logo}
              </div>
              <p className="font-semibold text-gray-900 text-center">{brand.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
