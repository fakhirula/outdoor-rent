import { Container } from "../Common/Container";

const brands = [
  { name: "Coleman" },
  { name: "The North Face" },
  { name: "Decathlon" },
  { name: "Osprey" },
  { name: "Salomon" },
  { name: "Arc'teryx" },
  { name: "Patagonia" },
  { name: "MSR" },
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
              <p className="font-semibold text-gray-900 text-center text-xl group-hover:scale-105 transition-transform">{brand.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
