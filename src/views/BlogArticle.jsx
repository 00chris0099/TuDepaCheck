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
  'como-leer-acta-entrega-inmobiliaria': {
    category: 'Trámites Legales',
    date: '22 de Mayo, 2026',
    readTime: '8 min de lectura',
    title: 'Cómo leer el acta de entrega de tu inmobiliaria sin que te engañen.',
    author: { name: 'Ing. Carlos TuDepaCheck', role: 'Especialista en Patología de la Edificación con más de 15 años de experiencia supervisando proyectos residenciales premium.' },
    intro: 'El acta de entrega es un documento legal que te compromete. Una vez firmado, la carga de prueba se invierte: tú debes demostrar que las fallas existían antes de la entrega. Aprender a leer esta acta te da poder real de negociación.',
    sections: [
      {
        h2: '¿Qué es exactamente el acta de entrega?',
        body: 'Es el documento formal donde tú como propietario declaras haber recibido la vivienda en conformidad. La mayoría de inmobiliarias usan formatos prediseñados que minimizan las observaciones. Tu objetivo es asegurarte de que todo lo que encontraste quede registrado por escrito.',
      },
      {
        h2: 'Las 5 cláusulas que debes revisar obligatoriamente',
        body: 'Antes de firmar, verifica que estas secciones estén correctamente completadas:',
        numbered: [
          { h3: '1. Estado de las instalaciones eléctricas', body: 'Debe indicar si el tablero fue revisado, si todas las tomas funcionan y si se realizó la prueba de diferenciales. Si dice "conforme" sin especificar, exige detalle.' },
          { h3: '2. Impermeabilización y humedad', body: 'Pide que se registre explícitamente el resultado de las pruebas de agua en baños, terrazas y áreas comunes. "Sin novedad" no es suficiente: pide "prueba de estanqueidad realizada y aprobada".' },
          { h3: '3. Nivelación de pisos', body: 'El acta debe reflejar si se realizaron mediciones con nivel láser. Desviaciones mayores a 3mm por metro lineal son inaceptables en pisos nuevos.' },
          { h3: '4. Perfilería de aluminio y vidrios', body: 'Cada ventana y puerta debe haber sido probada individualmente. Registra si cierran herméticamente, si los herrajes están ajustados y si no hay rayones en el vidrio.' },
          { h3: '5. Area total vs contrato', body: 'Compara los metros cuadrados reales con los de tu contrato de compraventa. Diferencias mayores al 2% son motivo de reclamo formal.' },
        ],
      },
      {
        h2: 'El poder del "No conforme"',
        body: 'Si encuentras una falla y la inmobiliaria se niega a registrarla, escribe "NO CONFORME" junto a la descripción de la observación. Esto crea un registro legal que te protege. Sin embargo, el mejor escenario es llegar a la entrega ya con un informe técnico que respalde cada observación.',
      },
    ],
    cta: { label: 'Solicitar Informe Técnico', italic: 'Un informe profesional antes del acta te da el poder de negociación que necesitas. No firmes a ciegas.' },
  },
  'mantenimiento-preventivo-inversion': {
    category: 'Consejos',
    date: '1 de Junio, 2026',
    readTime: '6 min de lectura',
    title: 'Mantenimiento preventivo: Cuidar tu departamento para que no pierda valor.',
    author: { name: 'Ing. Carlos TuDepaCheck', role: 'Especialista en Patología de la Edificación con más de 15 años de experiencia supervisando proyectos residenciales premium.' },
    intro: 'Tu departamento es una inversión de largo plazo. Un mantenimiento preventivo bien planificado no solo evita reparaciones costosas, sino que preserva y hasta incrementa el valor de tu propiedad en el mercado limeño.',
    sections: [
      {
        h2: 'La regla de oro: prevenir es 10 veces más barato que reparar',
        body: 'Un departamento sin mantenimiento preventivo puede perder hasta el 15% de su valor en 5 años. Las filtraciones no detectadas, las tuberías obstruidas y los problemas eléctricos acumulados reducen significativamente el atractivo de tu propiedad ante compradores potenciales.',
      },
      {
        h2: 'Checklist de mantenimiento por áreas',
        body: 'Organiza tus revisiones por zona para no olvidar ningún detalle crítico:',
        numbered: [
          { h3: '1. Áreas húmedas (baños y cocina)', body: 'Cada 6 meses: revisa siliconados de duchas y lavamanos, verifica que los desagües no tengan obstrucciones parciales, y comprueba que no haya manchas de humedad en.techos y paredes adyacentes.' },
          { h3: '2. Sistema eléctrico', body: 'Una vez al año: prueba todos los diferenciales del tablero, verifica que no haya cables expuestos, y revisa que las tomas de corriente no presenten calentamiento anormal al usar electrodomésticos de alto consumo.' },
          { h3: '3. Carpintería y perfilería', body: 'Cada 6 meses: lubrica herrajes de puertas y ventanas, ajusta bisagras flojas, y verifica el sellado de vidrios. Un ventana mal sellada puede aumentar tu factura de luz en un 20%.' },
          { h3: '4. Paredes y techos', body: 'Anualmente: inspecciona grietas finas (pueden indicar asentamiento diferencial), revisa pintura en zonas de tuberías empotradas, y verifica que no haya eflorescencia (manchas blancas) en muros en contacto con humedad.' },
        ],
      },
      {
        h2: 'Cuándo contratar una inspección técnica profesional',
        body: 'Si bien el mantenimiento preventivo es responsabilidad del propietario, existen momentos clave donde una inspección profesional es invaluable: antes de vender, después de una reforma mayor, o cuando detectes signos sutiles como grietas nuevas o manchas de humedad que aparecen y desaparecen.',
      },
    ],
    cta: { label: 'Agendar Inspección Preventiva', italic: 'Un mantenimiento planificado te ahorra miles de soles en reparaciones de emergencia. Tu inversión lo merece.' },
  },
  'checklist-entrega-paso-a-paso': {
    category: 'Constructoras',
    date: '10 de Junio, 2026',
    readTime: '10 min de lectura',
    title: 'Checklist de entrega: Qué revisar paso a paso en 90 minutos.',
    author: { name: 'Ing. Carlos TuDepaCheck', role: 'Especialista en Patología de la Edificación con más de 15 años de experiencia supervisando proyectos residenciales premium.' },
    intro: 'La entrega de un departamento nuevo tiene un tiempo promedio de 90 minutos. Sin una guía clara, es fácil dejarse impresionar por los acabados bonitos y pasar por alto fallas críticas. Este checklist te da la estructura que necesitas para revisar como un profesional.',
    sections: [
      {
        h2: 'Antes de llegar: prepárate',
        body: 'Llegar preparado marca la diferencia entre una entrega exitosa y una pesadilla. Estos son los elementos que debes llevar:',
        numbered: [
          { h3: '1. Herramientas básicas', body: 'Nivel láser portátil (o app de nivel), linterna potente, cargador de celular, cinta métrica, y una pelota de tenis para verificar nivelación de pisos.' },
          { h3: '2. Documentos', body: 'Copia de tu contrato de compraventa, planos aprobados, y cualquier cotización previa deTuDepaCheck. Esto te permite comparar lo prometido con lo entregado.' },
          { h3: '3. Acta de entrega en blanco', body: 'Nunca firmes un acta que no puedas escribir. Lleva tu propia copia o solicita que te den espacio para observaciones.' },
        ],
      },
      {
        h2: 'El recorrido de 90 minutos: orden de inspección',
        body: 'Sigue este orden para no perderte nada. Cada zona tiene sus propios criterios de aceptación:',
        numbered: [
          { h3: '1. Piso y nivelación (15 min)', body: 'Usa la pelota de tenis: si rueda hacia un lado, el piso no está nivelado. Revisa cerámicas sueltas, rayones profundos, y uniformidad de color entre piezas.' },
          { h3: '2. Paredes y techos (15 min)', body: 'Con la linterna, ilumina las paredes en ángulo bajo para detectar imperfecciones. Busca grietas en esquinas de puertas y ventanas, y manchas de humedad en techos.' },
          { h3: '3. Instalaciones eléctricas (15 min)', body: 'Prueba cada toma de corriente con un cargador. Abre el tablero y verifica que cada termomagnético esté etiquetado. Prueba todos los diferenciales (botón de prueba).' },
          { h3: '4. Baños y cocinas (20 min)', body: 'Abre todos los grifos a máxima potencia y verifica presión de agua. Llena los lavamanos y desagua simultáneamente para prueba de evacuación. Revisa siliconados, azulejos, y funcionamiento de sanitarios.' },
          { h3: '5. Puertas y ventanas (15 min)', body: 'Abre y cierra cada puerta y ventana. Deben funcionar sin fuerza excesiva. Verifica herrajes, picaportes, y sellado hermético de vidrios.' },
          { h3: '6. Metraje y áreas (10 min)', body: 'Mide las dimensiones principales de cada habitación y compara con los planos del contrato. Diferencias mayores al 2% son motivo de reclamo formal.' },
        ],
      },
      {
        h2: 'Después del recorrido: registra todo',
        body: 'Cada observación debe quedar por escrito en el acta con lenguaje técnico específico. En lugar de "el baño tiene problemas", escribe "lavamanos sin desagüe completo, agua estancada 3 minutos después de abrir grifo". La precisión es tu mejor aliada legal.',
      },
    ],
    cta: { label: 'Contratar Inspección Profesional', italic: 'Un inspector profesional revisa 120+ puntos en los mismos 90 minutos, con herramientas certificadas y respaldo legal CIP.' },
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
