import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// eslint-disable-next-line react-refresh/only-export-components
export const POSTS = [
  {
    slug: 'por-que-debes-inspeccionar-tu-departamento',
    category: 'Vicios Ocultos',
    readTime: '5 min de lectura',
    title: 'Los 5 vicios ocultos más comunes en Lima.',
    excerpt: 'Desde filtraciones invisibles hasta fallas estructurales leves, descubre lo que las inmobiliarias no quieren que veas antes de firmar.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvjTEkGWKKYGdGgQFLq3BwsQipbE2RRMHz0zxdQ-Zew5RuapaMuuzAXIzXHaTrjz1TvYZHrJAjZBvGOXchWZZESDWcjvrXZx6C9Z_mmXUhxTX4jyy7P7_mXI4yi8w817aEw4iiDPjIS_CfYw6-43Pp8kleet4Ya6rWpCIFqoO5_VBwzXpNrOak2IevqkFGX4C6DEzwA1xXyKM5nwAi4UJlQU1IjZuHWRGawJy08PihgqMTbQ5GPue_0MVjxENNYkSxecu2FPeK5Nc',
  },
  {
    slug: 'como-leer-acta-entrega-inmobiliaria',
    category: 'Trámites Legales',
    readTime: '8 min de lectura',
    title: 'Cómo leer el acta de entrega de tu inmobiliaria.',
    excerpt: 'No te dejes presionar. Aprende a identificar las cláusulas clave y tus derechos legales durante la entrega formal de tu vivienda.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1fCt0SpytTVpMhD9IhZW05HEvIZvOWrW1sfd4xbrjwtMz65L8M9UEAmMqoB4_92Urnz9ekkNuHVpgVGYs7RRXZHcTEzvrdJdnB033onlCVKHl-30Cf-FZB4Kj_FcLibTmJxFm3dbAejSs1tUPGUg9bxhD7Ngc2bmZiXvXkBEnKw5VWyoPYQhPu4lmQkzQ-nqcqge8YceI45FzvPOdHzXJpsheRHJZnYjHCumO8yDjMrD4llELWl4nBNU-OkBo8uRvEJVqVMAxjHs',
  },
  {
    slug: 'mantenimiento-preventivo-inversion',
    category: 'Consejos',
    readTime: '6 min de lectura',
    title: 'Mantenimiento preventivo: Tu inversión a largo plazo.',
    excerpt: 'Guía práctica para cuidar las instalaciones de tu departamento y evitar reparaciones costosas en el futuro cercano.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3LrpSFA0CE2603lT4whcx4GSyiPiEnv_dVRfalog62k6-vSX8Nkf5kZ1iPHccHtOkRhm1wIzE7IJIU2FrKoJojy3qdvmIvkIFPkcorOw2y0oQ6RV4jdVvnAI3MtrwRnVspS5Nw9frkbzUUyimW3T5w87oIUPUn1mtPj9t30eCaZqDLn1vMzEwb4qbRF6d9fR2zOgAiiTvHxpQ_6gR_qALq9DrKBJo7BImgdJvLTNetoBrSS1ihVD3W-ObsZQ3B09x7BTrbtTO-qg',
  },
  {
    slug: 'checklist-entrega-paso-a-paso',
    category: 'Constructoras',
    readTime: '10 min de lectura',
    title: 'Checklist de entrega: Qué revisar paso a paso.',
    excerpt: 'Desde el funcionamiento de grifos hasta la nivelación de pisos. Nuestra lista exhaustiva para que no se te escape ningún detalle técnico.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBM5kzZ0gfAhiaHlu7-ReVYkuuHrqs12AS9FfDF-zih_osU6WFttXvCsveiL4rdUlQI2iCoLQSFxMlod66aHcx9ADCUlTSxeP4NobwTMieJae-s6pC6D7mQAMK_YdLOHj0ACd32mYvsAptzx1g0uVxv64X4FM5jdSE__eYQkhHq7IBcBojZyk5Js7OPFDqUEhb2AycLgMQUCj_NsVyeSoT-eQunxeFZavvyAi7wWFmZySQcEmu6sBaXJiihY8-TMH-ZgZY2AyGf70Q',
  },
];

export default function BlogHub() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.scroll-reveal')
    
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect()
            const isVisible = rect.top < window.innerHeight - 100
            if (isVisible) {
                el.classList.add('visible')
            }
        })
    }

    window.addEventListener('scroll', revealOnScroll)
    revealOnScroll() // Trigger once on load

    return () => window.removeEventListener('scroll', revealOnScroll)
  }, [])

  const categories = ['Todos', 'Vicios Ocultos', 'Constructoras', 'Trámites Legales', 'Consejos']

  const filtered = POSTS.filter(p => {
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory
    const matchQ   = searchQuery === '' || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden">
      {/* Section 3.1: Blog Header */}
      <header className="bg-surface-container-low pt-24 pb-20 rounded-b-[80px] relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-desktop text-center relative z-10">
          {/* H1 Headline */}
          <h1 className="font-display text-display text-primary fade-in-up mb-12">
            El Blog del Propietario Informado.
          </h1>
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-10 spring-search">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-secondary text-2xl group-focus-within:scale-110 transition-transform">
                search
              </span>
              <input 
                className="w-full py-6 pl-14 pr-6 bg-surface-container-lowest border-none rounded-[12px] shadow-[0_20px_40px_-15px_rgba(26,54,93,0.08)] text-body-lg focus:ring-2 focus:ring-secondary transition-all outline-none" 
                placeholder="¿Qué necesitas saber sobre tu departamento?" 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3" id="pills-container">
            {categories.map((cat, index) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`staggered-pill px-6 py-2 rounded-full font-label-bold text-label-bold transition-all shadow-sm ${
                  activeCategory === cat 
                    ? 'pill-active bg-secondary text-on-secondary hover:opacity-90' 
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'
                }`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        {/* Decorative abstract background element */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary opacity-5 rounded-full blur-3xl"></div>
      </header>

      {/* Section 3.2: Editorial Grid */}
      <main className="bg-surface py-section-padding">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {filtered.map((post, i) => (
                <article key={post.slug} className="scroll-reveal group card-hover bg-surface-container-lowest rounded-lg overflow-hidden border border-surface-container shadow-[0_20px_40px_-5px_rgba(26,54,93,0.05)] hover:shadow-[0_30px_60px_-10px_rgba(26,54,93,0.12)] transition-all duration-500" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="parallax-container aspect-video relative">
                    <img className="parallax-image w-full h-full object-cover" alt={post.title} src={post.image}/>
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-[4px] font-caption text-caption uppercase tracking-wider backdrop-blur-sm bg-opacity-90">
                      {post.readTime}
                    </div>
                  </div>
                  <div className="p-8">
                    <span className="text-secondary font-label-bold text-label-bold uppercase tracking-widest block mb-3">{post.category}</span>
                    <h3 className="font-headline-lg text-headline-lg text-primary mb-4 group-hover:text-secondary transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-on-surface-variant font-body-md line-clamp-2 mb-6">
                      {post.excerpt}
                    </p>
                    <Link className="inline-flex items-center gap-2 text-secondary font-label-bold group/link" to={`/blog/${post.slug}`}>
                      Leer artículo
                      <span className="material-symbols-outlined arrow-slide transition-transform duration-300">arrow_forward</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-outline-variant text-[100px] leading-none block mb-4">search_off</span>
              <p className="text-on-surface-variant font-body-lg">No encontramos artículos para esa búsqueda.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
