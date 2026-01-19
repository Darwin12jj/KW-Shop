import ProductCard from '../shared/ProductCard'

const products = [
  { id: 1, name: 'Serum Iluminador Vitamina C', price: 89000, reviews: 127 },
  { id: 2, name: 'Crema Hidratante Luxury', price: 67000, reviews: 89 },
  { id: 3, name: 'Limpiador Facial Delicate', price: 45000, reviews: 156 }
]

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-nude">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl text-center mb-12">Productos Destacados</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
