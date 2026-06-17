import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Special case for list items delay
                if (entry.target.classList.contains('flex')) {
                    const items = entry.target.querySelectorAll('.stagger-item');
                    items.forEach((item, index) => {
                        setTimeout(() => item.classList.add('visible'), index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // Elements to observe
    document.querySelectorAll('.fade-in-up, .curtain-reveal, .stagger-item').forEach(el => observer.observe(el));

    // Magnetic Physics for Button
    const btn = document.querySelector('.magnetic-btn');
    if (btn) {
        const moveHandler = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        };
        const leaveHandler = () => {
            btn.style.transform = `translate(0, 0)`;
        };
        btn.addEventListener('mousemove', moveHandler);
        btn.addEventListener('mouseleave', leaveHandler);
    }

    // Parallax and Subtle Zoom Effect
    const handleScroll = () => {
        const scrolled = window.pageYOffset;
        
        // Photo parallax
        const photo = document.querySelector('.parallax-img');
        if(photo) {
            const rect = photo.getBoundingClientRect();
            if(rect.top < window.innerHeight && rect.bottom > 0) {
                const val = (scrolled - rect.top) * 0.05;
                photo.style.transform = `scale(1.1) translateY(${val}px)`;
            }
        }

        // Quote zoom
        const quote = document.getElementById('bg-quote');
        if(quote) {
            const rect = quote.getBoundingClientRect();
            if(rect.top < window.innerHeight && rect.bottom > 0) {
                const scale = 1 + (scrolled * 0.0001);
                quote.style.transform = `translateY(-80px) scale(${scale})`;
            }
        }
    };
    
    window.addEventListener('scroll', handleScroll);

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
  }, [])

  return (
    <div className="bg-surface text-on-surface font-body overflow-x-hidden selection:bg-secondary selection:text-primary pt-24">
      {/* Section 1: Hero Banner */}
      <section className="relative w-full flex flex-col items-center justify-center py-[100px] text-center px-4 overflow-hidden">
        <div className="max-w-[900px] w-full z-10">
          <h1 className="font-display font-bold text-primary leading-tight mb-8 split-reveal" style={{ fontSize: '56px' }}>
            <span className="block"><i style={{ fontStyle: 'normal' }}>Conoce al Ingeniero detrás</i></span>
            <span className="block"><i style={{ fontStyle: 'normal' }}>de tu tranquilidad.</i></span>
          </h1>
          <p className="font-body text-outline text-[20px] leading-relaxed fade-in-up" style={{ transitionDelay: '0.4s' }}>
            No somos una franquicia impersonal. Somos un equipo liderado por profesionales con décadas de experiencia técnica, enfocados exclusivamente en proteger tu inversión inmobiliaria con rigor y honestidad.
          </p>
        </div>
        {/* Background Ambient Shape */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-surface-variant rounded-full blur-3xl opacity-50 -z-10"></div>
      </section>

      {/* Section 2: Professional Profile */}
      <section className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[64px] items-center px-margin-desktop py-section-padding">
        {/* Left: Photo */}
        <div className="parallax-container relative group">
          <div className="curtain-reveal relative rounded-2xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(26,54,93,0.12)]">
            <img alt="Ingeniero Carlos" className="w-full aspect-[4/5] object-cover parallax-img" id="engineer-photo" src="https://lh3.googleusercontent.com/aida/AP1WRLs32bDNyug8wurjvCwMLUngJJywKZazRMCXrod7mRTB8HExwRl36Fb4aqJWc9pqBe4cKaXabg7t2GXbda5PrrpYPS6uHLOC9EvP2BmJOlRorHMY2AKKygXO-bzBzty1aYGYTSiE3VSYqiVRIVcSno2kat_gAOk1tix-oZ_8Zinh66p3D_5D5tuRU0jyGNzPfEfqhCfkWz0nlj7uOfInMwYxd8O8cTwUr7F7g3sMl7nrP3S9VzvIaKNnkjE"/>
          </div>
          {/* Decorative accent */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-4 border-b-4 border-secondary -z-10 transition-transform duration-500 group-hover:scale-110"></div>
        </div>

        {/* Right: Content */}
        <div className="flex flex-col space-y-8">
          <div className="stagger-item" style={{ transitionDelay: '0.1s' }}>
            <h3 className="font-display font-bold text-primary text-[32px] leading-tight mb-4">
              Ing. Carlos – Fundador y Auditor Principal.
            </h3>
            <div className="w-16 h-1 bg-secondary mb-6"></div>
          </div>
          <ul className="space-y-6 flex flex-col">
            <li className="flex items-start gap-4 stagger-item" style={{ transitionDelay: '0.2s' }}>
              <div className="bg-secondary p-1.5 rounded-full flex items-center justify-center mt-1">
                <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
              <div>
                <p className="font-display font-semibold text-primary">Ingeniero Civil Colegiado (CIP: 123456)</p>
                <p className="text-outline text-sm">Respaldo legal y profesional garantizado por el Colegio de Ingenieros.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 stagger-item" style={{ transitionDelay: '0.3s' }}>
              <div className="bg-secondary p-1.5 rounded-full flex items-center justify-center mt-1">
                <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
              <div>
                <p className="font-display font-semibold text-primary">Especialista en inspección técnica</p>
                <p className="text-outline text-sm">Certificado internacionalmente en patología de la construcción.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 stagger-item" style={{ transitionDelay: '0.4s' }}>
              <div className="bg-secondary p-1.5 rounded-full flex items-center justify-center mt-1">
                <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
              <div>
                <p className="font-display font-semibold text-primary">Ex-supervisor de calidad</p>
                <p className="text-outline text-sm">Más de 500 proyectos residenciales auditados con precisión milimétrica.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Section 3: Philosophy */}
      <section className="w-full bg-surface-variant relative py-[120px] overflow-hidden">
        {/* Background Quote Marks */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="text-[600px] font-bold text-secondary opacity-5 select-none leading-none transform -translate-y-20 transition-transform duration-1000" id="bg-quote">
            “
          </span>
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto text-center px-4">
          <h2 className="font-display font-bold text-primary text-[32px] mb-8 fade-in-up">
            Nació de una necesidad real.
          </h2>
          <p className="font-display italic text-outline text-[24px] leading-relaxed fade-in-up" style={{ transitionDelay: '0.2s' }}>
            "Vimos cómo cientos de familias entregaban los ahorros de su vida a constructoras sin un respaldo técnico real. TuDepaCheck nació para ser ese escudo imparcial que asegura que tu hogar no solo se vea bien por fuera, sino que sea estructuralmente perfecto por dentro."
          </p>
        </div>
      </section>

      {/* Section 4: CTA */}
      <section className="py-[120px] px-4 text-center">
        <div className="max-w-[700px] mx-auto">
          <p className="font-body text-primary text-[18px] mb-10 fade-in-up">
            Habla directamente con el ingeniero responsable de tu inspección. Resolvemos tus dudas antes de que tomes la decisión más importante de tu vida.
          </p>
          <a className="magnetic-btn shimmer-btn inline-flex items-center gap-3 bg-secondary px-12 py-5 rounded-full text-white font-display font-bold text-[18px] shadow-[0_15px_30px_-10px_rgba(197,160,89,0.4)] transition-all" href="https://wa.me/51987654321" target="_blank" rel="noreferrer">
            <span className="material-symbols-outlined">chat</span>
            Escribir al WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
