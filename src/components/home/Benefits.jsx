const benefits = [
  { icon: '✨', title: 'Ingredientes Naturales', desc: 'Fórmulas con extractos botánicos premium' },
  { icon: '🚚', title: 'Envío Gratis', desc: 'En compras mayores a $150.000' },
  { icon: '💎', title: 'Resultados Visibles', desc: 'Mejora tu piel en 4 semanas' },
  { icon: '🔒', title: 'Compra Segura', desc: 'Pagos protegidos y devoluciones fáciles' }
]

export default function Benefits() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {benefits.map((b, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl mb-4 text-gold">{b.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{b.title}</h3>
            <p className="text-sm text-gray-600">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
