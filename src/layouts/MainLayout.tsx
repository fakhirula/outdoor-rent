import type { ReactNode } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Link } from 'react-router-dom';

interface MainLayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export function MainLayout({ children, showNav = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-base-100 text-base-content flex flex-col">
      <Header />
      
      {showNav && (
        <nav className="sticky top-16 z-40 bg-base-100 border-y border-black">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 sm:gap-4 overflow-x-auto">
            <Link to="/" className="btn btn-ghost rounded-none text-sm whitespace-nowrap">
              Home
            </Link>
            <Link to="/produk" className="btn btn-ghost rounded-none text-sm whitespace-nowrap">
              Produk
            </Link>
            <Link to="/laundry" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden sm:flex">
              Laundry
            </Link>
            <Link to="/articles" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden md:flex">
              Artikel
            </Link>
            <Link to="/contact" className="btn btn-ghost rounded-none text-sm whitespace-nowrap hidden md:flex">
              Kontak
            </Link>

          </div>
        </nav>
      )}

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-base-100 border-t border-base-300 py-4 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm text-base-content/70">
          <Footer />
        </div>
      </footer>
    </div>
  );
}
