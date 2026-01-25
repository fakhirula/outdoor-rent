import { Container } from "../Common/Container";
import { Card } from "../Common/Card";
import { useState } from "react";

const reviews = [
  {
    name: "Budi Santoso",
    rating: 5,
    text: "Perlengkapan bagus, pengiriman cepat, dan harganya sangat terjangkau. Puas banget! Akan sewa lagi.",
    verified: true,
  },
  {
    name: "Siti Nurhaliza",
    rating: 5,
    text: "Layanan customer service yang luar biasa responsif. Peralatan dalam kondisi sempurna dan bersih.",
    verified: true,
  },
  {
    name: "Ahmad Wijaya",
    rating: 5,
    text: "Ini pertama kalinya sewa outdoor gear online. Prosesnya mudah, harga fair, dan saya sangat puas!",
    verified: true,
  },
];

export function GoogleReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };
  
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };
  
  const displayedReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length],
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Review dari Pelanggan</h2>
          <div className="flex justify-center items-center gap-4 mb-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-gray-900">
                  ★
                </span>
              ))}
            </div>
            <p className="text-xl font-semibold text-gray-900">4.8 dari 5</p>
          </div>
          <p className="text-gray-600">Berdasarkan 2,500+ ulasan verified di Google</p>
        </div>

        {/* Reviews with Side Navigation */}
        <div className="flex items-center justify-center gap-6 mb-12">
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="btn btn-primary rounded-none flex-shrink-0"
            aria-label="Previous review"
          >
            ←
          </button>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 max-w-5xl">
            {displayedReviews.map((review, idx) => (
              review && (
                <Card key={idx} className="p-6 flex flex-col h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-lg text-gray-900">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed text-sm flex-1">{review.text}</p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    {review.verified && (
                      <p className="text-xs text-gray-700">Verified Customer</p>
                    )}
                  </div>
                </Card>
              )
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="btn btn-primary rounded-none flex-shrink-0"
            aria-label="Next review"
          >
            →
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Ingin membaca ulasan lengkapnya?</p>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary rounded-none"
          >
            Baca Semua Review →
          </a>
        </div>
      </Container>
    </section>
  );
}
