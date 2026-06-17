import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1], delay: i * 0.1 } }),
}

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} variants={fadeUp} custom={delay} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

const SERVICES = [
  {
    chip: 'CRÍTICO',
    title: 'Instalaciones Eléctricas',
    desc: 'Verificación exhaustiva de tableros, termomagnéticos, fases y tomas de corriente bajo la estricta norma técnica vigente.',
    icon: 'electric_bolt',
    wide: true,
    items: ['Tablero eléctrico y protecciones','Termomagnéticos y diferenciales','Puesta a tierra certificada','Tomas de corriente por norma'],
  },
  {
    title: 'Sanitarios y Gas',
    desc: 'Pruebas de presión, estanqueidad y correcta evacuación pluvial para prevenir filtraciones futuras.',
    icon: 'water_drop',
    items: ['Prueba de presión de agua','Estanqueidad de tuberías','Conexiones de gas certificadas','Evacuación pluvial y desagüe'],
  },
  {
    title: 'Acabados Arquitectónicos',
    desc: 'Nivelación de pisos, verticalidad de muros y calidad premium en carpintería y pintura.',
    icon: 'architecture',
    items: ['Nivelación de pisos y cerámicos','Verticalidad de muros y tabiques','Carpintería y ventanería','Pintura y revestimientos'],
  },
  {
    wide: true,
    title: 'Metraje Real',
    desc: 'Escaneo láser de alta precisión para confirmar que los metros cuadrados entregados coinciden exactamente con tu contrato.',
    icon: 'straighten',
    items: ['Medición láser de precisión','Comparación con planos contractuales','Áreas comunes y privativas','Alturas de piso a techo'],
  },
]

function BentoServiceCard({ s, delay }) {
  const cardRef = useRef(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const handleMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--px', `${x}px`)
    card.style.setProperty('--py', `${y}px`)
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rx = ((y - cy) / 35).toFixed(2)
    const ry = ((cx - x) / 35).toFixed(2)
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`
  }
  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={s.wide ? 'md:col-span-7' : 'md:col-span-5'}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="bento-card group relative overflow-hidden bg-white rounded-xl border border-[#c4c6cf]/30 h-[420px] p-8 flex flex-col justify-between shadow-[0_4px_20px_-5px_rgba(26,54,93,0.08)] transition-all duration-300"
      >
        <div className="spotlight absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="relative z-10">
          {s.chip && <span className="chip-critical mb-4">{s.chip}</span>}
          <h3 className="font-display text-[#1A365D] text-2xl font-bold mb-3">{s.title}</h3>
          <p className="text-[#43474e] text-sm leading-relaxed mb-4">{s.desc}</p>
          <ul className="space-y-1.5">
            {s.items.map(item => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#43474e]">
                <span className="material-symbols-outlined text-[#C5A059] text-sm leading-none">check_circle</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={`relative z-10 flex ${s.wide ? 'justify-end pr-4' : 'justify-center'}`}>
          <span className="material-symbols-outlined text-[#C5A059]/20 group-hover:text-[#C5A059]/40 transition-colors duration-300 text-[8rem] leading-none select-none">{s.icon}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <div className="bg-[#fbf9f8]">
      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="pt-24 lg:pt-32 pb-10 bg-[#1A365D] relative overflow-hidden">
        {/* Blueprint overlay */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          <img
            alt="Blueprint pattern"
            className="w-full h-full object-cover select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLuYwpGEVw7ARP5XKiB2q6jFMXsDZf9BF-evE3T9o87bTWD8LWS8VESyT4v3drqxd3Hbqg9AmydP8ntoN2k5JMwrYQvyh_i20DxbVVrCzkACich-urI46pmOdfH4jSYQYmGUVQ5sAAnDQJSG9IZaW8O4gOjLcwBCOgwg3nY8rL_11BdH5SKtSHME5Vw1ILZPv9JGsow7EeJWogCyD3KTjPhoZdEQGw_Qo1oMSrMENjAC47_PpLaJs71TwQVMq-mH-1ao62SLZgcWY"
          />
        </div>
        <div className="container-main relative z-10 text-center py-14">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#C5A059] text-sm font-bold uppercase tracking-widest mb-4">
            Qué revisamos exactamente
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="font-display text-white text-4xl lg:text-5xl font-bold mb-5 leading-tight">
            ¿Qué revisamos exactamente<br className="hidden lg:block" /> en esos 90 minutos?
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="text-gray-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Una auditoría técnica rigurosa que cubre cada rincón de tu propiedad antes de que firmes cualquier documento.
          </motion.p>
        </div>
      </section>

      {/* ── Grid ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-[#f6f3f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {SERVICES.map((s, i) => (
              <BentoServiceCard key={s.title} s={s} delay={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Certification Banner ───────────────────────────────── */}
      <section className="py-16 bg-[#1A365D] relative overflow-hidden">
        {/* Blueprint overlay */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          <img
            alt="Blueprint pattern"
            className="w-full h-full object-cover select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLuYwpGEVw7ARP5XKiB2q6jFMXsDZf9BF-evE3T9o87bTWD8LWS8VESyT4v3drqxd3Hbqg9AmydP8ntoN2k5JMwrYQvyh_i20DxbVVrCzkACich-urI46pmOdfH4jSYQYmGUVQ5sAAnDQJSG9IZaW8O4gOjLcwBCOgwg3nY8rL_11BdH5SKtSHME5Vw1ILZPv9JGsow7EeJWogCyD3KTjPhoZdEQGw_Qo1oMSrMENjAC47_PpLaJs71TwQVMq-mH-1ao62SLZgcWY"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-10 flex flex-col lg:flex-row items-center justify-between gap-8 backdrop-blur-sm">
              <div>
                <h3 className="font-display text-white text-2xl font-bold mb-3">Certificación de Entrega</h3>
                <p className="text-gray-100 max-w-xl leading-relaxed">
                  Emitimos un reporte técnico vinculante que puedes presentar a la constructora para exigir <strong className="text-white">subsanaciones antes de la firma final.</strong>
                </p>
              </div>
              <Link to="/contacto" className="inline-flex flex-shrink-0 items-center justify-center gap-2 bg-[#C5A059] text-white border-none rounded-lg font-bold px-6 py-3 hover:bg-[#b08d4b] transition-colors whitespace-nowrap">
                <span className="material-symbols-outlined leading-none">download</span>
                Descargar Reporte Modelo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Bottom CTA ─────────────────────────────────────────── */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><h2 className="font-display text-[#1A365D] text-3xl lg:text-4xl font-bold mb-10">¿Tu departamento pasa nuestra prueba de 50 puntos?</h2></Reveal>
          <Reveal delay={1} className="flex flex-col items-center gap-4">
            <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#C5A059] text-white border-none rounded-lg font-bold px-6 py-3 hover:bg-[#b08d4b] transition-colors">
              <span className="material-symbols-outlined leading-none">chat_bubble</span>
              Agendar Pre-Diagnóstico por WhatsApp
            </a>
            <p className="text-[#74777f] text-sm">Sin compromiso. Evaluación inicial gratuita vía remota con nuestros expertos.</p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
