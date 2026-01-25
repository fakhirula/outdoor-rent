import { Container } from "../Common/Container";
import { Card } from "../Common/Card";

const services = [
  {
    icon: "▢",
    title: "Pengiriman Cepat",
    description: "Gratis ongkir untuk wilayah Jakarta dan sekitarnya dalam 24 jam",
  },
  {
    icon: "◇",
    title: "Harga Kompetitif",
    description: "Tarif sewa terbaik dengan kualitas perlengkapan yang terjamin",
  },
  {
    icon: "⬛",
    title: "Asuransi Gratis",
    description: "Perlindungan asuransi penuh untuk setiap penyewaan tanpa biaya tambahan",
  },
  {
    icon: "⌂",
    title: "Konsultasi Gratis",
    description: "Tim ahli kami siap membantu memilih perlengkapan yang tepat",
  },
  {
    icon: "▤",
    title: "Packaging Rapi",
    description: "Perlengkapan dikemas dengan aman dan profesional",
  },
  {
    icon: "✶",
    title: "Garansi Kepuasan",
    description: "Uang kembali 100% jika tidak puas dengan layanan kami",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Kami berkomitmen memberikan pengalaman terbaik untuk setiap pelanggan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
