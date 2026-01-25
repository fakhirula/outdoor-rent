import { Container } from "./Common/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 text-base-content py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Outdoor Rent</h3>
            <p className="text-sm mb-4">Penyedia perlengkapan outdoor berkualitas dengan harga terjangkau dan layanan terpercaya.</p>
            <div className="flex gap-4">
              <a href="https://instagram.com/outdoorrent.id" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Instagram</a>
              <a href="https://wa.me/6285123456789" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">WhatsApp</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-primary">Home</a></li>
              <li><a href="/rental" className="hover:text-primary">Sewa Perlengkapan</a></li>
              <li><a href="/laundry" className="hover:text-primary">Laundry Service</a></li>
              <li><a href="/store" className="hover:text-primary">Toko</a></li>
              <li><a href="/articles" className="hover:text-primary">Artikel</a></li>
              <li><a href="/contact" className="hover:text-primary">Kontak</a></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Informasi</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Alamat:</strong> Jl. Merdeka No. 123, Depok 16425</li>
              <li><strong>Telepon:</strong> +62 851-2345-6789</li>
              <li><strong>Email:</strong> info@outdoorrent.id</li>
              <li><strong>Jam Kerja:</strong> 09:00 - 18:00 WITA</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Dapatkan update terbaru dan penawaran eksklusif</p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Email Anda"
                className="input input-bordered rounded-none text-sm w-full"
              />
              <button type="submit" className="btn btn-primary rounded-none btn-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-base-300 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-left">
            {/* Copyright */}
            <div>
              <p>&copy; {currentYear} Outdoor Rent. All rights reserved.</p>
            </div>

            {/* Legal */}
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
              <a href="#" className="hover:text-primary">FAQ</a>
            </div>

            {/* Payment Methods */}
            <div>
              <p className="font-semibold mb-2">Metode Pembayaran</p>
              <p>Transfer Bank • E-wallet • Cicilan</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
