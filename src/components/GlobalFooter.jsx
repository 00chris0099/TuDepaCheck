import { Link } from 'react-router-dom'

const COL1 = [
  { to: '/',           label: 'Inicio' },
  { to: '/servicios',  label: 'Servicios' },
  { to: '/nosotros',   label: 'Nosotros' },
]
const COL2 = [
  { to: '/blog',       label: 'Blog' },
  { to: '/faq',        label: 'FAQ' },
  { to: '/contacto',   label: 'Contacto' },
  { to: '/legal',      label: 'Legal' },
]

export default function GlobalFooter() {
  return (
    <footer className="bg-[#1A365D] text-white">
      {/* ── Main footer body ───────────────────────────────────── */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 group mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#C5A059]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C5A059]/30 transition-colors">
                <span className="material-symbols-outlined text-[#C5A059] text-xl leading-none">home_work</span>
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">
                TuDepa<span className="text-[#C5A059]">Check</span>
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mb-6">
              Protegemos tu inversión inmobiliaria en Lima. Auditamos más de 50 puntos críticos con tecnología de precisión para garantizar que recibes exactamente lo que pagaste.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/51987654321"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#C5A059] text-white border-none rounded-xl font-bold px-6 py-3 transition-all duration-300 hover:bg-[#b08d4b] hover:shadow-[0_8px_20px_-4px_rgba(197,160,89,0.4)]"
              >
                <span className="material-symbols-outlined text-base leading-none">chat_bubble</span>
                WhatsApp
              </a>
              <a
                href="mailto:hola@tudepacheck.pe"
                className="inline-flex items-center gap-2 px-4 py-3 border border-white/20 text-white/70 text-xs font-medium rounded-xl hover:border-white/40 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-base leading-none">mail</span>
                Email
              </a>
            </div>
          </div>

          {/* Nav col 1 */}
          <div>
            <p className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em] mb-5">Navegación</p>
            <ul className="space-y-3">
              {COL1.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/70 text-sm hover:text-white transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav col 2 */}
          <div>
            <p className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em] mb-5">Recursos</p>
            <ul className="space-y-3">
              {COL2.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/70 text-sm hover:text-white transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ─────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs">
            © 2026 TuDepaCheck. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/legal" className="text-white/50 text-xs hover:text-white transition-colors">Términos</Link>
            <span className="text-white/20">·</span>
            <Link to="/legal" className="text-white/50 text-xs hover:text-white transition-colors">Privacidad</Link>
            <span className="text-white/20">·</span>
            <Link to="/legal" className="text-white/50 text-xs hover:text-white transition-colors">Libro de Reclamaciones</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
