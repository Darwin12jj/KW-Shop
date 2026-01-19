export default function Header() {
  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">KARWIN</h1>
        <nav className="hidden md:flex gap-8">
          <a href="#" className="hover:text-gold transition-colors">Productos</a>
          <a href="#" className="hover:text-gold transition-colors">Categorías</a>
          <a href="#" className="hover:text-gold transition-colors">Nosotros</a>
        </nav>
        <div className="flex gap-4">
          <button className="hover:text-gold">🔍</button>
          <button className="hover:text-gold">👤</button>
          <button className="hover:text-gold">🛒</button>
        </div>
      </div>
    </header>
  )
}
