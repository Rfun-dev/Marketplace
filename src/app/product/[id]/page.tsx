'use client';

import { products } from '@/data/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetail({ params }: PageProps) {
  const [paramsResolved, setParamsResolved] = useState<{ id: string } | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Resolve params on client side
  if (!paramsResolved) {
    params.then(setParamsResolved);
    return <div>Loading...</div>;
  }

  const product = products.find((p) => p.id === paramsResolved.id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Produk tidak ditemukan</h1>
            <Link href="/" className="text-blue-600 hover:underline">
              ← Kembali ke beranda
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-gray-600 mb-8">
            <Link href="/" className="hover:text-blue-600">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/" className="hover:text-blue-600">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-800 font-semibold">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-8 flex items-center justify-center h-96 relative">
                <div className="text-9xl">{product.image}</div>
                {product.badge && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white font-bold px-4 py-2 rounded-full">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Image Gallery (placeholder) */}
              <div className="flex gap-4 mt-4">
                {[1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    className="h-20 w-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl hover:border-2 hover:border-blue-600 transition"
                  >
                    {product.image}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              {/* Category & Rating */}
              <p className="text-blue-600 font-semibold mb-2">{product.category}</p>

              {/* Name */}
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="font-bold text-lg">{product.rating}</span>
                  <span className="text-gray-600">({product.reviews.toLocaleString()} ulasan)</span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl font-bold text-blue-600">
                    Rp{(product.price / 1000).toFixed(0)}K
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through">
                      Rp{(product.originalPrice / 1000).toFixed(0)}K
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-orange-600 font-bold text-lg">
                    Hemat {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </p>
                )}
              </div>

              {/* Stock */}
              <div className="mb-6">
                <p className={`text-lg font-semibold mb-2 ${product.stock > 10 ? 'text-green-600' : 'text-orange-600'}`}>
                  {product.stock > 10 ? `✅ ${product.stock} tersedia` : `⚠️ Hanya ${product.stock} tersisa`}
                </p>
              </div>

              {/* Quantity */}
              <div className="mb-6 flex items-center gap-4">
                <span className="font-semibold text-gray-700">Jumlah:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 border-l border-r border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Deskripsi</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition flex items-center justify-center gap-2">
                  <span>🛒</span> Tambah ke Keranjang
                </button>
                <button className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 rounded-lg transition">
                  ❤️ Simpan
                </button>
              </div>

              {/* Features */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Keunggulan Produk</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Produk Original & Bergaransi Resmi</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Gratis Ongkos Kirim ke Seluruh Indonesia</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Garansi Uang Kembali 100%</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-700">Bisa Cicilan 0% untuk Pembelian Tertentu</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Produk Lainnya di Kategori Ini</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products
                .filter((p) => p.category === product.category && p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-4 h-full">
                      <div className="h-40 bg-gradient-to-br from-blue-50 to-orange-50 rounded flex items-center justify-center text-5xl mb-4">
                        {relatedProduct.image}
                      </div>
                      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{relatedProduct.name}</h3>
                      <p className="text-blue-600 font-bold text-lg">
                        Rp{(relatedProduct.price / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
