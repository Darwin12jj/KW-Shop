export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-gray-100"></div>
      <div className="p-4">
        <h3 className="font-semibold mb-2">{product.name}</h3>
        <div className="flex items-center mb-2">
          <span className="text-gold">★★★★★</span>
          <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
        </div>
        <p className="text-2xl font-bold mb-4">${product.price.toLocaleString()}</p>
        <button className="w-full bg-black text-gold py-3 rounded hover:bg-gold hover:text-black transition-colors">
          Agregar al Carrito
        </button>
      </div>
    </div>
  )
}
