export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200 py-12 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Tentang Kami */}
          <div>
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <span>⚡</span> ElectroMart
            </h3>
            <p className="text-sm text-gray-400">
              Marketplace elektronik terpercaya dengan produk berkualitas dan harga terjangkau.
            </p>
          </div>

          {/* Kategori */}
          <div>
            <h4 className="text-white font-bold mb-4">Kategori</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition">Smartphone</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Laptop</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Audio</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Accessories</a></li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h4 className="text-white font-bold mb-4">Bantuan</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition">Hubungi Kami</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">FAQ</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Syarat & Ketentuan</a></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-white font-bold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li>📧 info@electromart.com</li>
              <li>📱 +62 123 4567 890</li>
              <li>📍 Jakarta, Indonesia</li>
              <li className="pt-2 flex gap-2">
                <a href="#" className="text-orange-500 hover:text-orange-400">f</a>
                <a href="#" className="text-orange-500 hover:text-orange-400">𝕏</a>
                <a href="#" className="text-orange-500 hover:text-orange-400">📷</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex items-center justify-between gap-4 mb-4 text-sm flex-wrap">
            <div className="flex items-center gap-4 text-slate-300">
              <span className="flex items-center gap-1">✅ Produk Original</span>
              <span className="flex items-center gap-1">🚚 Gratis Ongkir</span>
              <span className="flex items-center gap-1">🔄 Garansi</span>
            </div>

            <p className="text-slate-400 text-sm">© {currentYear} ElectroMart. Semua hak dilindungi.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
