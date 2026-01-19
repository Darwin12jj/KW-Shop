export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-gold text-xl mb-4">Sobre Karwin</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-gold">Nuestra Historia</a></li>
            <li><a href="#" className="hover:text-gold">Misión y Valores</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gold text-xl mb-4">Ayuda</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-gold">Preguntas Frecuentes</a></li>
            <li><a href="#" className="hover:text-gold">Política de Envíos</a></li>
            <li><a href="#" className="hover:text-gold">Devoluciones</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gold text-xl mb-4">Contacto</h3>
          <ul className="space-y-2 text-sm">
            <li>WhatsApp: +57 XXX XXX XXXX</li>
            <li>Email: hola@karwin.co</li>
            <li>Lun-Vie 9am-6pm</li>
          </ul>
        </div>
        <div>
          <h3 className="text-gold text-xl mb-4">Síguenos</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold">📷</a>
            <a href="#" className="hover:text-gold">📘</a>
            <a href="#" className="hover:text-gold">🎵</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
