'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/60 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container py-4 flex items-center gap-4">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-4 w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 font-bold text-2xl text-slate-900 hover:opacity-90 transition">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow">⚡</span>
            <span className="text-lg">ElectroMart</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="search"
                aria-label="Cari produk"
                placeholder="Cari produk, merk, atau model..."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-sky-500"
              />
              <button aria-label="search" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-sky-600">
                🔍
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3">
            <button className="text-sm text-slate-700 hover:text-sky-600 transition hidden sm:inline-flex items-center gap-2">
              <span className="text-lg">👤</span>
              <span>Masuk</span>
            </button>
            <button className="text-sm text-slate-700 hover:text-sky-600 transition hidden sm:inline-flex items-center gap-2">
              <span className="text-lg">❤️</span>
              <span>Wishlist</span>
            </button>
            <button className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-md">
              <span>🛒</span>
              <span className="text-sm">Keranjang</span>
              {cartCount > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        {/* Navigation */}
        <nav className="mt-3 flex gap-6 text-sm text-slate-600">
          <Link href="/" className="hover:text-sky-600 transition py-2">Beranda</Link>
          <Link href="/" className="hover:text-sky-600 transition py-2">Kategori</Link>
          <Link href="/" className="hover:text-sky-600 transition py-2">Penawaran</Link>
          <Link href="/" className="hover:text-sky-600 transition py-2">Bantuan</Link>
        </nav>
      </div>
    </header>
  );
}
