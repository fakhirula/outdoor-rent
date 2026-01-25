import { Container } from "../components/Common/Container";
import { Card } from "../components/Common/Card";

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <Container>
          <h1 className="text-4xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-xl opacity-90">Tim kami siap membantu menjawab pertanyaan Anda</p>
        </Container>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <Card className="p-8">
              <div className="text-2xl mb-4 font-semibold">WA</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">WhatsApp</h3>
              <a
                href="https://wa.me/6285123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline font-semibold break-all"
              >
                +62 851-2345-6789
              </a>
              <p className="text-sm text-gray-600 mt-2">Respon cepat 24/7</p>
            </Card>

            <Card className="p-8">
              <div className="text-2xl mb-4 font-semibold">IG</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instagram</h3>
              <a
                href="https://instagram.com/outdoorrent.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline font-semibold"
              >
                @outdoorrent.id
              </a>
              <p className="text-sm text-gray-600 mt-2">Follow untuk update terbaru</p>
            </Card>

            <Card className="p-8">
              <div className="text-2xl mb-4 font-semibold">LOC</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Alamat</h3>
              <p className="text-gray-900 font-semibold">
                Jl. Merdeka No. 123<br />
                Depok, Jawa Barat 16425
              </p>
              <p className="text-sm text-gray-600 mt-2">Jam Kerja: 09:00 - 18:00</p>
            </Card>
          </div>

          {/* Form & Map Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>

              <form className="space-y-6">
                <div>
                  <label className="label-text">Nama Lengkap</label>
                  <input type="text" placeholder="Nama Anda" className="input input-bordered rounded-none w-full" />
                </div>

                <div>
                  <label className="label-text">Email</label>
                  <input type="email" placeholder="Email Anda" className="input input-bordered rounded-none w-full" />
                </div>

                <div>
                  <label className="label-text">Nomor Telepon</label>
                  <input type="tel" placeholder="+62 8xx-xxxx-xxxx" className="input input-bordered rounded-none w-full" />
                </div>

                <div>
                  <label className="label-text">Subjek</label>
                  <select className="select select-bordered rounded-none w-full">
                    <option>Pilih Subjek</option>
                    <option>Pertanyaan Umum</option>
                    <option>Laporan Masalah</option>
                    <option>Saran & Masukan</option>
                    <option>Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="label-text">Pesan</label>
                  <textarea
                    placeholder="Tulis pesan Anda di sini..."
                    rows={5}
                    className="textarea textarea-bordered rounded-none w-full resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary rounded-none w-full text-lg py-3">
                  Kirim Pesan
                </button>
              </form>
            </div>

            {/* Google Map */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Lokasi Kami</h2>

              <Card className="overflow-hidden h-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.6433885699636!2d106.79167!3d-6.378594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69eb87e8e9e9e9%3A0x1234567890abc!2sDepok%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1234567890"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </Card>

              {/* Additional Info */}
              <div className="mt-8 space-y-4">
                <div className="flex gap-4">
                  <span className="text-2xl font-semibold">OF</span>
                  <div>
                    <p className="font-semibold text-gray-900">Toko Fisik</p>
                    <p className="text-gray-600 text-sm">Kunjungi toko kami untuk melihat langsung produk berkualitas kami</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-2xl font-semibold">TIME</span>
                  <div>
                    <p className="font-semibold text-gray-900">Jam Operasional</p>
                    <p className="text-gray-600 text-sm">Senin - Jumat: 09:00 - 18:00</p>
                    <p className="text-gray-600 text-sm">Sabtu: 09:00 - 17:00</p>
                    <p className="text-gray-600 text-sm">Minggu & Hari Libur: Tutup</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Social Media Section */}
      <section className="bg-gray-50 py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ikuti Kami di Social Media</h2>
            <p className="text-gray-600 mb-8">Dapatkan update terbaru, tips, dan promosi eksklusif</p>

            <div className="flex justify-center gap-6">
              <a
                href="https://instagram.com/outdoorrent.id"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white p-4 rounded-none hover:shadow-sm transition-shadow text-sm font-semibold tracking-wide"
              >
                INSTAGRAM
              </a>
              <a
                href="https://wa.me/6285123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white p-4 rounded-none hover:shadow-sm transition-shadow text-sm font-semibold tracking-wide"
              >
                WHATSAPP
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white p-4 rounded-none hover:shadow-sm transition-shadow text-sm font-semibold tracking-wide"
              >
                YOUTUBE
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white p-4 rounded-none hover:shadow-sm transition-shadow text-sm font-semibold tracking-wide"
              >
                FACEBOOK
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
