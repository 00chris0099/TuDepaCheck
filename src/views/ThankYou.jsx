import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/* ── Animated SVG Checkmark ──────────────────────────────────────── */
function AnimatedGoldCheck() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 18 }}
      className="relative w-36 h-36 mx-auto mb-10"
    >
      {/* Glow ring */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1.2, opacity: [0, 0.3, 0] }}
        transition={{ delay: 0.8, duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 rounded-full bg-[#C5A059]/20"
      />
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Outer circle */}
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          stroke="#C5A059"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Inner filled circle */}
        <motion.circle
          cx="60"
          cy="60"
          r="48"
          fill="#C5A059"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 20 }}
          style={{ transformOrigin: '60px 60px' }}
        />
        {/* Checkmark path */}
        <motion.path
          d="M38 62 L52 76 L82 44"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.0, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </motion.div>
  )
}

export default function ThankYou() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center bg-[#F3F4F6] py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-lg mx-auto px-6"
      >
        {/* Animated Gold Checkmark */}
        <AnimatedGoldCheck />

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="font-display text-[#1A365D] text-3xl lg:text-4xl font-bold mb-5"
        >
          ¡Excelente decisión!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-[#666666] text-base leading-relaxed mb-8"
        >
          Tu solicitud fue recibida exitosamente. Uno de nuestros ingenieros se pondrá en contacto contigo en las próximas <strong className="text-[#1A365D]">2 horas hábiles</strong> para coordinar los detalles de tu inspección.
        </motion.p>

        {/* Next steps card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="bg-white rounded-2xl border border-[#e5e7eb] p-6 mb-8 shadow-[0_4px_20px_-5px_rgba(26,54,93,0.06)]"
        >
          <p className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Próximos pasos</p>
          {[
            { icon: 'phone_in_talk', text: 'Te llamaremos para confirmar fecha y hora de la inspección.' },
            { icon: 'engineering', text: 'El ingeniero llegará equipado con herramientas de precisión.' },
            { icon: 'description', text: 'Recibirás tu informe en máximo 48 horas hábiles.' },
          ].map((item, i) => (
            <div key={i} className={`flex items-start gap-3 ${i > 0 ? 'mt-4 pt-4 border-t border-[#f0f0f0]' : ''}`}>
              <div className="w-9 h-9 rounded-full bg-[#C5A059]/10 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#C5A059] text-base leading-none">{item.icon}</span>
              </div>
              <p className="text-[#666666] text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </motion.div>

        {/* Blog suggestion card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="bg-white rounded-2xl border border-[#e5e7eb] p-6 mb-8 shadow-[0_4px_20px_-5px_rgba(26,54,93,0.06)]"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#1A365D]/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#1A365D] text-xl">auto_stories</span>
            </div>
            <div className="text-left">
              <p className="font-display text-[#1A365D] text-sm font-bold">Mientras esperas...</p>
              <p className="text-[#888888] text-xs">Aprende a proteger tu inversión</p>
            </div>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#C5A059] font-semibold text-sm hover:text-[#b08d4b] transition-colors group"
          >
            Explorar artículos del blog
            <span className="material-symbols-outlined text-base leading-none transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A365D] text-white font-semibold text-sm rounded-xl hover:bg-[#132b4a] transition-colors"
          >
            <span className="material-symbols-outlined text-base leading-none">home</span>
            Volver al inicio
          </Link>
          <a
            href="https://wa.me/51987654321"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C5A059] text-white font-semibold text-sm rounded-xl hover:bg-[#b08d4b] transition-colors"
          >
            <span className="material-symbols-outlined text-base leading-none">chat_bubble</span>
            Escribir al WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </div>
  )
}
