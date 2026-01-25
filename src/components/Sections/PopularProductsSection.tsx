import { Container } from "../Common/Container";
import { Card } from "../Common/Card";
import { formatPrice } from "../../lib/utils";

const popularProducts = [
  {
    id: 1,
    name: "Tenda Camping 4 Orang",
    category: "Camping",
    price: 150000,
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=300&h=300&fit=crop",
    rating: 4.9,
    reviews: 245,
  },
  {
    id: 2,
    name: "Sleeping Bag Premium",
    category: "Sleeping",
    price: 95000,
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=300&h=300&fit=crop",
    rating: 4.8,
    reviews: 189,
  },
  {
    id: 3,
    name: "Backpack 60L",
    category: "Backpack",
    price: 120000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Hiking Boot Professional",
    category: "Footwear",
    price: 110000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    rating: 4.9,
    reviews: 203,
  },
];

export function PopularProductsSection() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Produk Paling Diminati</h2>
          <p className="text-xl text-gray-600 mb-8">
            Pilihan perlengkapan outdoor favorit pelanggan kami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden group cursor-pointer">
              {/* Image */}
              <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded-none text-xs font-semibold">
                  ★ {product.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-xs font-semibold text-gray-800 uppercase mb-2">
                  {product.category}
                </p>
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  {product.reviews} ulasan
                </p>

                {/* Price and Button */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <p className="text-2xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </p>
                  <button className="btn btn-primary rounded-none">
                    Add
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn btn-primary rounded-none text-lg px-8 py-3">Lihat Semua Produk →</button>
        </div>
      </Container>
    </section>
  );
}
