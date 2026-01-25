import { HeroSection } from "../components/Sections/HeroSection";
import { ServicesSection } from "../components/Sections/ServicesSection";
import { AboutSection } from "../components/Sections/AboutSection";
import { GoogleReviewsSection } from "../components/Sections/GoogleReviewsSection";
import { BrandsSection } from "../components/Sections/BrandsSection";
import { PopularProductsSection } from "../components/Sections/PopularProductsSection";
import { TestimonialsSection } from "../components/Sections/TestimonialsSection";
import { Container } from "../components/Common/Container";

export default function Landing() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* About Section */}
      <AboutSection />

      {/* Google Reviews Section */}
      <GoogleReviewsSection />

      {/* Brands Section */}
      <BrandsSection />

      {/* Popular Products Section */}
      <PopularProductsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <Container>
          <div className="text-center text-white space-y-6">
            <h2 className="text-4xl font-bold">Siap untuk Petualangan Berikutnya?</h2>
            <p className="text-xl opacity-90">
              Mulai sewa perlengkapan outdoor terbaik sekarang juga dengan harga terjangkau
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <button className="bg-white hover:bg-gray-100 text-black font-semibold px-8 py-3 rounded-none transition-colors border border-white">
                Jelajahi Katalog
              </button>
              <button className="border border-white hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-none transition-colors">
                Hubungi Kami
              </button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
