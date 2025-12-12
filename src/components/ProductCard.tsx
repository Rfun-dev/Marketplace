'use client';

import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="relative bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-transform transform hover:-translate-y-1 cursor-pointer">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full z-10 shadow">
            {product.badge}
          </div>
        )}

        {/* Image */}
        <div className="h-44 flex items-center justify-center bg-gradient-to-br from-sky-50 to-orange-50 text-6xl">
          {product.image}
        </div>

        {/* Content */}
        <div className="p-4 bg-white">
          {/* Category */}
          <p className="text-xs text-blue-600 font-semibold mb-2">{product.category}</p>

          {/* Name */}
          <h3 className="text-sm font-semibold text-slate-900 mb-2 line-clamp-2" style={{minHeight: '3rem'}}>
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <span className="text-yellow-400">⭐</span>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="mb-3">
            <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-sky-600">
                  Rp{(product.price / 1000).toFixed(0)}K
                </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  Rp{(product.originalPrice / 1000).toFixed(0)}K
                </span>
              )}
            </div>
            {product.originalPrice && (
              <p className="text-xs text-orange-500 font-semibold mt-1">
                Hemat {Math.round((1 - product.price / product.originalPrice) * 100)}%
              </p>
            )}
          </div>

          {/* Stock & Button */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <span className={`text-xs font-semibold ${product.stock > 10 ? 'text-green-600' : 'text-orange-600'}`}>
              {product.stock > 10 ? `${product.stock} tersedia` : 'Terbatas'}
            </span>
            <button className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-3 py-2 rounded-md transition flex items-center gap-2">
              <span>🛒</span>
              <span>Beli</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
