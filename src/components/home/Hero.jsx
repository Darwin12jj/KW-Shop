export default function Hero() {
  return (
    <section className="h-[70vh] bg-nude flex items-center justify-center px-4">
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl mb-4">Descubre Tu Mejor Versión</h1>
        <p className="text-xl mb-8 text-gray-700">
          Productos faciales premium con envío gratis en compras +$150.000
        </p>
        <div className="flex gap-4 justify-center flex-col md:flex-row">
          <button className="bg-black text-gold px-8 py-4 rounded hover:bg-gold hover:text-black transition-colors">
            Explorar Productos
          </button>
          <button className="border-2 border-black px-8 py-4 rounded hover:bg-black hover:text-gold transition-colors">
            Conocer Más
          </button>
        </div>
      </div>
    </section>
  )
}
