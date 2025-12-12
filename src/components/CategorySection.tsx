export default function CategorySection() {
  const categories = [
    { name: 'Smartphone', icon: '📱', color: 'from-blue-400 to-blue-600' },
    { name: 'Laptop', icon: '💻', color: 'from-purple-400 to-purple-600' },
    { name: 'Audio', icon: '🎧', color: 'from-pink-400 to-pink-600' },
    { name: 'Tablet', icon: '📲', color: 'from-green-400 to-green-600' },
    { name: 'Wearable', icon: '⌚', color: 'from-orange-400 to-orange-600' },
    { name: 'Camera', icon: '📷', color: 'from-red-400 to-red-600' },
    { name: 'Gaming', icon: '🎮', color: 'from-indigo-400 to-indigo-600' },
    { name: 'Accessories', icon: '🔌', color: 'from-cyan-400 to-cyan-600' },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Kategori Populer</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`bg-gradient-to-br ${category.color} text-white p-6 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex flex-col items-center gap-2 group`}
            >
              <span className="text-4xl group-hover:scale-110 transition">
                {category.icon}
              </span>
              <span className="text-sm font-semibold text-center">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
