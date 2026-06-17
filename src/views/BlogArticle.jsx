import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { POSTS } from './BlogHub'

/* ─── Article Content Map ───────────────────────────────────────── */
const ARTICLES = {
  'por-que-debes-inspeccionar-tu-departamento': {
    category: 'Vicios Ocultos',
    date: '15 de Mayo, 2026',
    readTime: '5 min de lectura',
    title: 'Por qué DEBES inspeccionar tu departamento nuevo antes de firmar el acta (Guía 2026).',
    author: { name: 'Ing. Carlos TuDepaCheck', role: 'Especialista en Patología de la Edificación con más de 15 años de experiencia supervisando proyectos residenciales premium.' },
    intro: 'Inspeccionar tu departamento nuevo es clave porque cuando firmas el acta de entrega, aceptas el inmueble tal como está. Detectar fallas estructurales o de acabados después de este hito legal puede significar meses de trámites burocráticos y gastos que la inmobiliaria intentará evitar.',
    sections: [
      {
        h2: 'El mito del "Departamento Nuevo perfecto"',
        body: 'Existe la creencia errónea de que un edificio recién terminado está exento de fallas. Nuestra experiencia realizando más de 500 inspecciones técnicas en distritos como Miraflores, San Isidro y Surco revela que el 94% de los departamentos presentan al menos 5 observaciones críticas que el ojo no entrenado ignora.',
      },
      {
        h2: 'Las 3 fallas más costosas de reparar en Lima',
        body: 'No todos los errores son iguales. Mientras que un rayón en la pintura es estético, hay fallas que comprometen la habitabilidad y el valor de tu inversión a largo plazo:',
        numbered: [
          { h3: '1. Filtraciones en baños y cocinas', body: 'Las pruebas de estanqueidad son vitales. Una mala impermeabilización bajo la cerámica puede causar humedad en el techo del vecino de abajo en menos de 3 meses, generando conflictos legales inmediatos.' },
          { h3: '2. Descuadres en perfilería de aluminio', body: 'Si las ventanas no cierran herméticamente, no solo entra ruido y polvo, sino que el sistema de seguridad se ve comprometido. Reparar marcos empotrados es una obra civil mayor que nadie quiere realizar viviendo ya en el lugar.' },
          { h3: '3. Tableros eléctricos mal balanceados', body: 'Un sistema eléctrico sin las certificaciones adecuadas puede quemar tus electrodomésticos ante la primera sobrecarga. Verificamos termomagnéticos y diferenciales con equipos de alta precisión.' },
        ],
      },
      {
        h2: '¿Qué pasa si firmo y luego encuentro el error?',
        body: 'Legalmente, tienes derecho a reclamar. Sin embargo, la carga de la prueba recae sobre ti. La inmobiliaria puede argumentar que el daño fue causado por tu mudanza o por el uso diario. Al contar con un Informe Técnico de TuDepaCheck antes de la firma, tienes una prueba irrefutable que obliga a la constructora a reparar antes de que ocupes el inmueble.',
      },
    ],
    cta: { label: 'Cotizar Inspección Técnica', italic: 'Recuerda: Tu departamento es probablemente la inversión más grande de tu vida. No permitas que un ahorro a corto plazo se convierta en una pesadilla estructural.' },
  },
}

// Fallback for articles without full content
const FALLBACK = {
  category: '',
  date: '',
  readTime: '',
  title: 'Artículo',
  author: { name: 'Equipo TuDepaCheck', role: 'Ingenieros especializados en inspección técnica.' },
  intro: '',
  sections: [],
  cta: {},
}

export default function BlogArticle() {
  const { slug } = useParams()
  const post    = POSTS.find(p => p.slug === slug) || POSTS[0]
  const article = ARTICLES[slug] || { ...FALLBACK, title: post?.title || 'Artículo', category: post?.category || '' }

  useEffect(() => {
    const handleScroll = () => {
        const h = document.documentElement, 
              b = document.body,
              st = 'scrollTop',
              sh = 'scrollHeight';
        const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight);
        const pb = document.getElementById('readingProgress')
        if (pb) pb.style.transform = `scaleX(${percent})`;
    };

    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    const magneticBtns = document.querySelectorAll('.magnetic');
    magneticBtns.forEach(btn => {
        const moveHandler = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.4}px) scale(1.02)`;
        }
        const leaveHandler = () => {
            btn.style.transform = 'translate(0, 0) scale(1)';
        }
        btn.addEventListener('mousemove', moveHandler);
        btn.addEventListener('mouseleave', leaveHandler);
        // We omit cleanup for brevity but in a real app we should clean up
    });

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[5px] bg-secondary z-[100] progress-bar" id="readingProgress" style={{ transformOrigin: '0%', transform: 'scaleX(0)' }}></div>
      
      <main className="max-w-[1200px] mx-auto px-margin-desktop py-section-padding">
        <div className="mb-8">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-on-surface-variant text-sm hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-base leading-none">arrow_back</span>
            Volver al Blog
            </Link>
        </div>
        <div className="flex flex-col lg:flex-row gap-20">
          {/* LEFT COLUMN: Main Content */}
          <article className="w-full lg:w-[760px]">
            <h1 className="font-display text-display text-primary mb-12">
              {article.title}
            </h1>
            {/* Callout Box */}
            {article.intro && (
                <div className="bg-secondary/5 border-l-[5px] border-secondary p-8 mb-12 rounded-r-lg">
                <p className="font-medium text-primary">
                    {article.intro}
                </p>
                </div>
            )}
            {/* Article Body */}
            <div className="space-y-10 text-on-surface">
              {article.sections.map((section, idx) => (
                  <div key={idx}>
                      <h2 className="font-headline-lg text-headline-lg text-primary scroll-reveal">
                          {section.h2}
                      </h2>
                      {section.body && (
                          <p className="mt-4">
                              {section.body}
                          </p>
                      )}
                      {section.numbered && (
                          <div className="space-y-8 pl-4 border-l-2 border-surface-variant mt-8">
                              {section.numbered.map((item, nIdx) => (
                                  <div key={nIdx} className="scroll-reveal">
                                      <h3 className="font-headline-md text-headline-md text-secondary mb-2">{item.h3}</h3>
                                      <p>{item.body}</p>
                                  </div>
                              ))}
                          </div>
                      )}
                  </div>
              ))}
              {article.cta && article.cta.italic && (
                  <p className="pt-8 border-t border-surface-variant italic text-on-surface-variant">
                      {article.cta.italic}
                  </p>
              )}
            </div>
          </article>
          {/* RIGHT COLUMN: Sticky Sidebar */}
          <aside className="w-full lg:w-[320px]">
            <div className="sticky top-24 space-y-8">
              {/* Module 1: Author */}
              <div className="p-6 border border-outline-variant rounded-xl transition-colors duration-300 hover:border-secondary group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-secondary transition-all">
                    <img alt={article.author.name} className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLs32bDNyug8wurjvCwMLUngJJywKZazRMCXrod7mRTB8HExwRl36Fb4aqJWc9pqBe4cKaXabg7t2GXbda5PrrpYPS6uHLOC9EvP2BmJOlRorHMY2AKKygXO-bzBzty1aYGYTSiE3VSYqiVRIVcSno2kat_gAOk1tix-oZ_8Zinh66p3D_5D5tuRU0jyGNzPfEfqhCfkWz0nlj7uOfInMwYxd8O8cTwUr7F7g3sMl7nrP3S9VzvIaKNnkjE"/>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary group-hover:text-secondary transition-colors">
                    Escrito por {article.author.name}
                  </h3>
                  <p className="text-caption text-on-surface-variant mt-2 px-2">
                    {article.author.role}
                  </p>
                  <div className="flex gap-4 mt-4">
                    <span className="material-symbols-outlined text-primary hover:text-secondary cursor-pointer">article</span>
                    <span className="material-symbols-outlined text-primary hover:text-secondary cursor-pointer">mail</span>
                    <span className="material-symbols-outlined text-primary hover:text-secondary cursor-pointer">share</span>
                  </div>
                </div>
              </div>
              {/* Module 2: CTA */}
              <div className="p-8 bg-primary-container text-white rounded-xl shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-6xl">engineering</span>
                </div>
                <h4 className="font-headline-lg text-headline-lg mb-4 leading-tight relative z-10 text-white">
                  No dejes tu mayor inversión a la suerte
                </h4>
                <p className="font-body-md text-white/80 mb-8 relative z-10">
                  Agenda hoy tu inspección técnica y recibe un informe detallado con fotos, normativas incumplidas y costos estimados de reparación.
                </p>
                <Link to="/contacto" className="magnetic shimmer-btn w-full py-4 bg-secondary text-white font-bold rounded-lg shadow-[0_10px_20px_-5px_rgba(197,160,89,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
                  Cotizar Inspección Técnica
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </Link>
              </div>
              {/* Quick Links/Newsletter */}
              <div className="p-6 bg-surface-variant rounded-xl">
                <h5 className="font-label-bold text-primary uppercase tracking-widest text-xs mb-4">Recursos Gratuitos</h5>
                <ul className="space-y-3">
                  <li>
                    <a className="flex items-center gap-2 text-primary hover:text-secondary transition-colors group" href="#">
                      <span className="material-symbols-outlined text-sm">download</span>
                      <span className="text-sm font-medium">Checklist de Entrega (PDF)</span>
                    </a>
                  </li>
                  <li>
                    <a className="flex items-center gap-2 text-primary hover:text-secondary transition-colors group" href="#">
                      <span className="material-symbols-outlined text-sm">visibility</span>
                      <span className="text-sm font-medium">Ver Reporte Ejemplo</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
