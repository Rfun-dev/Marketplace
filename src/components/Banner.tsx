'use client';

export default function Banner() {
  return (
    <section className="relative bg-gradient-to-r from-sky-600 to-indigo-600 text-white overflow-hidden py-20">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -ml-48 -mb-48"></div>

      {/* Content */}
      <div className="container flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:w-2/3">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
            Teknologi Terdepan dengan Harga Terjangkau
          </h1>
          <p className="text-base md:text-lg mb-6 text-sky-100/90">
            Temukan ribuan produk elektronik pilihan dengan garansi resmi dan layanan cepat.
          </p>
          <div className="flex gap-4">
            <button className="inline-flex items-center gap-2 bg-white text-sky-700 px-6 py-3 rounded-md shadow hover:scale-105 transition">🛍️ Belanja Sekarang</button>
            <button className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 transition">📱 Download App</button>
          </div>
        </div>

        {/* Illustration */}
        <div className="lg:w-1/3 flex items-center justify-center">
          <div className="rounded-xl bg-white/10 p-8 shadow-inner">
            <div className="icon-xl">💻</div>
          </div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="absolute bottom-6 left-6 bg-white text-slate-800 px-4 py-2 rounded-lg shadow text-sm font-medium">✅ Produk Asli Bergaransi</div>
      <div className="absolute bottom-6 right-6 bg-amber-500 text-white px-4 py-2 rounded-lg shadow text-sm font-medium">🚚 Gratis Ongkos Kirim</div>
    </section>
  );
}
