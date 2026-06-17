import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { to: '/',           label: 'Inicio' },
  { to: '/servicios',  label: 'Servicios' },
  { to: '/nosotros',   label: 'Nosotros' },
  { to: '/blog',       label: 'Blog' },
  { to: '/faq',        label: 'FAQ' },
  { to: '/contacto',   label: 'Contacto' },
]

export default function GlobalHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'bg-[#1A365D]/98 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.25)]'
          : 'bg-[#1A365D]'
      }`}
    >
      <div className="container-main">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-[#C5A059]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C5A059]/30 transition-colors duration-300">
              <span className="material-symbols-outlined text-[#C5A059] text-xl leading-none">home_work</span>
            </div>
            <div>
              <span className="font-display font-bold text-white text-lg leading-tight tracking-tight">
                TuDepa<span className="text-[#C5A059]">Check</span>
              </span>
              <p className="text-white/50 text-[10px] leading-none tracking-widest uppercase hidden sm:block">
                Inspección Técnica
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav ───────────────────────────────────────── */}
          <nav className="hidden lg:flex gap-7 items-center">
            {NAV.map(link => {
              const active = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative text-sm font-medium transition-colors duration-300 py-1 ${
                    active
                      ? 'text-[#C5A059]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#C5A059] rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* ── Desktop CTA ───────────────────────────────────────── */}
          <Link
            to="/contacto"
            className="hidden lg:inline-flex items-center justify-center gap-2 bg-[#C5A059] text-white rounded-xl font-bold px-6 py-3 transition-all duration-300 hover:bg-[#b08d4b] hover:shadow-[0_8px_24px_-6px_rgba(197,160,89,0.5)] active:scale-[0.97]"
          >
            <span className="material-symbols-outlined text-base leading-none">calendar_month</span>
            Agendar Inspección
          </Link>

          {/* ── Mobile Hamburger ──────────────────────────────────── */}
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            className="lg:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Menú"
          >
            <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ───────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#132b4a] border-t border-white/10"
          >
            <nav className="container-main py-4 flex flex-col gap-1">
              {NAV.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    onClick={closeMenu}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      location.pathname === link.to
                        ? 'bg-[#C5A059]/15 text-[#C5A059]'
                        : 'text-white/75 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
              >
                <Link
                  to="/contacto"
                  onClick={closeMenu}
                  className="mt-2 mx-0 flex items-center justify-center gap-2 bg-[#C5A059] text-white border-none rounded-xl font-bold px-6 py-3 transition-all duration-300 hover:bg-[#b08d4b]"
                >
                  <span className="material-symbols-outlined text-base leading-none">calendar_month</span>
                  Agendar Inspección
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
