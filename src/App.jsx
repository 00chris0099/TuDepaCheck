import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import GlobalHeader from './components/GlobalHeader'
import GlobalFooter from './components/GlobalFooter'
import Home       from './views/Home'
import Services   from './views/Services'
import About      from './views/About'
import BlogHub    from './views/BlogHub'
import BlogArticle from './views/BlogArticle'
import FAQ        from './views/FAQ'
import Contact    from './views/Contact'
import Legal      from './views/Legal'
import ThankYou   from './views/ThankYou'

/* Page transition variant */
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter:   { opacity: 1, y: 0,  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.25 } },
}

function AnimatedPage({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

function useGlobalCursor() {
  useEffect(() => {
    // Check if device supports hover (desktop)
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mediaQuery.matches) return

    const dot  = document.createElement('div')
    const ring = document.createElement('div')
    dot.className  = 'cursor-dot'
    ring.className = 'cursor-ring'
    document.body.appendChild(dot)
    document.body.appendChild(ring)

    let mx = -200, my = -200, rx = -200, ry = -200
    const onMove = e => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top = my + 'px'
    }
    window.addEventListener('mousemove', onMove)

    let raf
    const tick = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      raf = requestAnimationFrame(tick)
    }
    tick()

    const onOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .bento-card, select, input, textarea')
      if (target) {
        dot.style.width = '48px'
        dot.style.height = '48px'
        dot.style.background = 'rgba(197, 160, 89, 0.2)'
      } else {
        dot.style.width = '10px'
        dot.style.height = '10px'
        dot.style.background = '#C5A059'
      }
    }
    window.addEventListener('mouseover', onOver)

    return () => {
      cancelAnimationFrame(raf)
      dot.remove()
      ring.remove()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])
}

export default function App() {
  const location = useLocation()
  useGlobalCursor()

  return (
    <div className="flex flex-col min-h-screen">
      <GlobalHeader />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"           element={<AnimatedPage><Home /></AnimatedPage>} />
            <Route path="/servicios"  element={<AnimatedPage><Services /></AnimatedPage>} />
            <Route path="/nosotros"   element={<AnimatedPage><About /></AnimatedPage>} />
            <Route path="/blog"       element={<AnimatedPage><BlogHub /></AnimatedPage>} />
            <Route path="/blog/:slug" element={<AnimatedPage><BlogArticle /></AnimatedPage>} />
            <Route path="/faq"        element={<AnimatedPage><FAQ /></AnimatedPage>} />
            <Route path="/contacto"   element={<AnimatedPage><Contact /></AnimatedPage>} />
            <Route path="/legal"      element={<AnimatedPage><Legal /></AnimatedPage>} />
            <Route path="/gracias"    element={<AnimatedPage><ThankYou /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>
      </main>

      <GlobalFooter />
    </div>
  )
}
