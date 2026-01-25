import { Link } from "react-router-dom";

const options = [
  {
    title: "Sewa Perlengkapan",
    description: "Pilih opsi sewa untuk kebutuhan perjalanan singkat dengan harga terjangkau.",
    cta: "Lihat produk sewa",
    to: "/rental?mode=sewa",
    accent: "bg-black text-white",
  },
  {
    title: "Beli Perlengkapan",
    description: "Cari perlengkapan baru untuk koleksi Anda dengan pilihan produk lengkap.",
    cta: "Lihat produk beli",
    to: "/rental?mode=beli",
    accent: "bg-white text-black border border-black",
  },
];

export default function Produk() {
  return (
    <section className="min-h-[60vh] bg-gray-50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.3em] text-xs text-gray-500 mb-2">Produk</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Pilih cara belanja Anda</h1>
          <p className="text-gray-600">Satu tempat untuk sewa atau beli perlengkapan outdoor, pilih yang paling cocok.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {options.map((option) => (
            <div key={option.title} className="card rounded-none border border-gray-200 bg-white shadow-sm">
              <div className="p-6 flex flex-col h-full">
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">{option.title}</h2>
                  <p className="text-gray-600">{option.description}</p>
                </div>
                <div className="mt-6">
                  <Link className={`btn rounded-none w-full ${option.accent}`} to={option.to}>
                    {option.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
