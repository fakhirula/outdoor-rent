import { Container } from "../Common/Container";
import { Card } from "../Common/Card";

const testimonials = [
  {
    id: 1,
    name: "Rina Wijaya",
    role: "Pemula Hiking",
    image: "https://i.pravatar.cc/150?img=1",
    text: "Awalnya saya takut membeli perlengkapan hiking karena mahal. Tapi dengan sewa di Outdoor Rent, saya bisa mencoba dan tahu apa yang aku suka. Sekarang sudah naik gunung 5 kali! Terima kasih Outdoor Rent.",
    rating: 5,
  },
  {
    id: 2,
    name: "Dedi Gunawan",
    role: "Adventure Enthusiast",
    image: "https://i.pravatar.cc/150?img=3",
    text: "Sebagai pemandu gunung, saya sering merekomendasikan Outdoor Rent kepada klien saya. Kualitasnya terjamin, harganya kompetitif, dan pelayanannya sangat profesional. Terus berkembang ya!",
    rating: 5,
  },
  {
    id: 3,
    name: "Lina Hartono",
    role: "Keluarga Punya 3 Anak",
    image: "https://i.pravatar.cc/150?img=5",
    text: "Liburan keluarga jadi lebih seru karena bisa sewa perlengkapan outdoor lengkap. Pengiriman tepat waktu, peralatan bersih, dan customer service-nya ramah banget. Rekomendasi untuk semua keluarga!",
    rating: 5,
  },
  {
    id: 4,
    name: "Yanto Kusuma",
    role: "Content Creator",
    image: "https://i.pravatar.cc/150?img=7",
    text: "Untuk project konten outdoor saya, Outdoor Rent adalah partner terbaik. Mereka memahami kebutuhan saya dan selalu siap mendukung. Hasilnya konten berkualitas dan followers pun bertambah!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Testimoni Pelanggan</h2>
          <p className="text-xl text-gray-600">
            Dengarkan cerita nyata dari para petualang yang telah mempercayai kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-8 flex flex-col">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lg text-gray-900">
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 mb-6 flex-1 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-none object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
