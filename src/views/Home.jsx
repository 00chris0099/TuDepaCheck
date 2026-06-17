import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    document.querySelectorAll('section').forEach(section => {
      section.classList.add('opacity-0')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main>

      {/* Hero Section */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto opacity-0 fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
          <div className="slide-in-left">
            <h1 className="font-display text-[42px] md:text-display font-extrabold text-primary leading-tight mb-4">
              Protegemos la inversión de tu departamento nuevo en Lima
            </h1>
            <p className="font-body-lg text-on-surface-variant mb-8 max-w-xl">
              Aseguramos que tu nueva propiedad cumpla con los estándares técnicos y estructurales. No recibas llaves sin la validación de nuestros ingenieros expertos.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer" className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-lg font-label-bold pulse-cta hover:bg-secondary-fixed transition-colors flex items-center gap-3 shadow-soft">
                <span className="material-symbols-outlined">chat</span>
                Agendar Pre-Diagnóstico por WhatsApp
              </a>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <div className="flex text-secondary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <span className="font-label-bold text-on-surface-variant text-sm">4.9/5 basado en 200+ inspecciones</span>
            </div>
          </div>
          <div className="fade-in-up delay-200">
            <div className="relative rounded-xl overflow-hidden shadow-soft aspect-[4/3] border-4 border-white">
              <img alt="Engineer inspecting modern apartment interior" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLtn2KUPv5OnUPgWr-kMlM5OGIIh5xUv_Q7b5kSvhQGi4SuEg6neEDbQ3Fh4LssC6vIV4wGfhJKvkBCkaZ-GVjCmKWO9joDlqAvwQnCEp85zU1vCzgHGpY3Jm8Y7RlWmkHXy4CEv1cgo2r9HODlc-fPJxoswPjocM_lMQeYEp9IbCXpVS_0QN21JmztPc2xCVRJ_E4dF8aLBIEFe7UHqrdeGBpbID4vpxYJfQYFTexkLKQlC20pla0MkGh8" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-surface-variant/50 py-12 border-y border-outline-variant/20 opacity-0 fade-in-up">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
          <p className="font-label-bold text-on-surface-variant uppercase tracking-widest text-xs mb-8">Inspeccionamos proyectos de las mejores inmobiliarias</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-display font-black text-2xl text-primary">URBANA</div>
            <div className="font-display font-black text-2xl text-primary">MARCAN</div>
            <div className="font-display font-black text-2xl text-primary">IMAGINA</div>
            <div className="font-display font-black text-2xl text-primary">EDIFICA</div>
            <div className="font-display font-black text-2xl text-primary">SANA</div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-surface-container-low py-section-padding opacity-0 fade-in-up">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[800px] mx-auto text-center fade-in-up">
          <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">Cuidado Propietario</span>
          <h2 className="font-display text-headline-lg text-primary mb-6">¿Sabías que los vicios ocultos los terminas pagando tú?</h2>
          <p className="font-body-lg text-on-surface-variant leading-relaxed">
            Muchas fallas estructurales, eléctricas o de acabados no son visibles al ojo inexperto durante la entrega. Si no las detectas a tiempo, la inmobiliaria podría evadir responsabilidades, dejándote con reparaciones costosas que afectan tu patrimonio y seguridad.
          </p>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto opacity-0 fade-in-up">
        <h2 className="font-display text-headline-lg text-primary text-center mb-16">Claridad técnica, sin demoras. Así funciona TuDepaCheck:</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="bg-white p-10 rounded-xl shadow-soft border border-outline-variant/30 hover:translate-y-[-8px] transition-transform duration-300">
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-white shadow-lg">
              <span className="material-symbols-outlined text-3xl">calendar_month</span>
            </div>
            <h3 className="font-headline-md text-primary mb-4">1. Agenda Tu Cita</h3>
            <p className="font-body-md text-on-surface-variant">Coordinamos con la fecha de entrega de tu inmobiliaria. Estamos disponibles en todo Lima Metropolitana.</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-soft border border-outline-variant/30 hover:translate-y-[-8px] transition-transform duration-300">
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-white shadow-lg">
              <span className="material-symbols-outlined text-3xl">content_paste_search</span>
            </div>
            <h3 className="font-headline-md text-primary mb-4">2. Inspección Técnica</h3>
            <p className="font-body-md text-on-surface-variant">Un ingeniero colegiado revisa 120+ puntos críticos: desde humedad con sensores hasta nivelación láser.</p>
          </div>
          <div className="bg-white p-10 rounded-xl shadow-soft border border-outline-variant/30 hover:translate-y-[-8px] transition-transform duration-300">
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-6 text-white shadow-lg">
              <span className="material-symbols-outlined text-3xl">description</span>
            </div>
            <h3 className="font-headline-md text-primary mb-4">3. Informe Inmediato</h3>
            <p className="font-body-md text-on-surface-variant">Recibes un reporte fotográfico y legal listo para presentar a la inmobiliaria y exigir las correcciones.</p>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-section-padding bg-surface-bright opacity-0 fade-in-up">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative fade-in-up">
              <div className="aspect-square rounded-xl overflow-hidden border-8 border-white shadow-soft">
                <img alt="Headshot of a smiling professional structural engineer in a hard hat" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLs32bDNyug8wurjvCwMLUngJJywKZazRMCXrod7mRTB8HExwRl36Fb4aqJWc9pqBe4cKaXabg7t2GXbda5PrrpYPS6uHLOC9EvP2BmJOlRorHMY2AKKygXO-bzBzty1aYGYTSiE3VSYqiVRIVcSno2kat_gAOk1tix-oZ_8Zinh66p3D_5D5tuRU0jyGNzPfEfqhCfkWz0nlj7uOfInMwYxd8O8cTwUr7F7g3sMl7nrP3S9VzvIaKNnkjE" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-xl hidden md:block">
                <p className="font-display font-bold text-2xl">15+ Años</p>
                <p className="font-caption opacity-80 uppercase tracking-tighter">De Experiencia</p>
              </div>
            </div>
            <div className="slide-in-left">
              <h2 className="font-display text-headline-lg text-primary mb-6">Tu inspección está en manos de un experto colegiado</h2>
              <p className="font-body-lg text-on-surface-variant mb-6 leading-relaxed">
                No enviamos técnicos generalistas. Todas nuestras revisiones son supervisadas y firmadas por ingenieros civiles con registro vigente en el CIP (Colegio de Ingenieros del Perú).
              </p>
              <p className="font-body-md text-on-surface-variant mb-10">
                Esto te brinda el respaldo legal necesario ante cualquier controversia con la constructora, asegurando que tus observaciones tengan peso técnico real.
              </p>
              <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer" className="border-2 border-secondary text-secondary px-8 py-4 rounded-lg font-label-bold hover:bg-secondary/10 transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined">person</span>
                Hablar con el Ingeniero
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-primary py-section-padding opacity-0 fade-in-up">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
          <h2 className="font-display text-headline-lg text-white mb-16">Lo que dicen nuestros clientes satisfechos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-white p-8 rounded-xl shadow-lg text-left">
              <div className="aspect-video bg-surface-dim rounded-lg mb-6 overflow-hidden relative group cursor-pointer">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="A brightly lit modern kitchen interior with marble countertops and minimalist wooden cabinets" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3dfPcZyf-f_hVkv9xjSD1ZR4GI9XKER0iU9Q_RmSM_MPXZY5dwaINsTm0Jpgj-G8XUmjAsPDluNyk0WM_CCeOjNETmKFrDCmjw4c3ZLIXmHJnevxoRhLDF2uttbe7Us761DxZk0IPcATJPzXRGC3F7gnvLJwua49csHuVYzdEMf0PUI59QvB8afHTnClTxxdQBUG9p0VxJ8GcBOtSNiYzxlKElqxI5vLVd73t1CCx0YoXcsFV3ouhR7rHNV3Pd2NgQCzUB3g037A" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-5xl opacity-80 group-hover:scale-110 transition-transform">play_circle</span>
                </div>
              </div>
              <p className="font-body-md text-on-surface-variant italic mb-6">&quot;Encontraron filtraciones que yo jamás hubiera visto. Gracias a su reporte, la inmobiliaria reparó todo antes de mudarme.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-variant rounded-full overflow-hidden">
                  <img alt="Portrait of a satisfied customer" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyprCM2deBb-joT3rL8u2wtxIL111FkR8dRUBvbCevI_yF7eBaJI5Sp4msJGjC4D_T4vJeE0x_mxrblExgQtqCHqENxoGsV1qoqLjRknWVhvQK6rPgpeFbKsH5MK8nSC_VhVga2A0sZ41v3FlOLsK9wA-l1yAjdZziLvI42tyBVuiCHmpZY2crhubXE1cOJ54LLKq79GRgyXhOIRpoC5-akoYnI1TKAUlZvgktW4TskhnPVxT87ztTjaiQDxxGToMu-5cPYYj90WU" />
                </div>
                <div>
                  <p className="font-label-bold text-primary">Carlos Mendez</p>
                  <p className="text-xs text-on-surface-variant">Propietario en Miraflores</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-left">
              <div className="aspect-video bg-surface-dim rounded-lg mb-6 overflow-hidden relative group cursor-pointer">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="A spacious living room in a high-end apartment with floor-to-ceiling windows overlooking a cityscape" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWAuKF1fWhfeu_inTy1cxIpCH80HUQfy93GJewGCif926Sfbg8aB1RM3Zn5J1l1TaB-6krgnf3dtWQnvUICjAxa-1iOvIZqxCcYwJ261YzttvfLRtWwmD9urGiA9khD0P7MVleVZxu9TZZ6CXu-b-cZbxnAfCp-s8RqHUyl9_CwywpihMqd4VenxVQb2_5ChgOXXEq3rAtTOljpDmLJVMwa7sV2mBlvI8kh-HCU7Kk5tbFH2OZZZYUGscBQBWa5jC0-W4Ie9xoub4" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-5xl opacity-80 group-hover:scale-110 transition-transform">play_circle</span>
                </div>
              </div>
              <p className="font-body-md text-on-surface-variant italic mb-6">&quot;Muy profesionales y detallistas. El ahorro en futuras reparaciones pagó la inspección por diez veces.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-variant rounded-full overflow-hidden">
                  <img alt="Portrait of a satisfied customer" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfvkcC7Gl_1m5IdUEPj6-0dq_iQrBWnKe3hyNcSzfNZt2MXgcWhHqQd5VvCg5ZSwgqU9I43Cux_Jy1XUqnguiUhUu1VvfHlv1D5HMZGx1JtATxI1eH2xaA7pA-xT-dshNs0uf41OGH78LbFlBU13MqqHFf7dkhqr4h8YRu2ymkWxB-qzmhrnRNARiaaS4jDaI3OEgzmgnJk7PJfvg1FUu7SRZllLKqQMT5VRbk8GydygC7szhKBfUaf8alKhbQ6Y412i4VPmK1P9I" />
                </div>
                <div>
                  <p className="font-label-bold text-primary">Elena Rodriguez</p>
                  <p className="text-xs text-on-surface-variant">Inversionista Inmobiliaria</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-left">
              <div className="aspect-video bg-surface-dim rounded-lg mb-6 overflow-hidden relative group cursor-pointer">
                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Close up of high quality architectural details like a glass railing and hardwood flooring" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkuhBopSMOGEMkABw_JINgXw_C_FzUmxcLocbBo12T25lHH4jd-EQ7kcR7EuQJsn2B_ehOJvFN_peWf7_hj9aUPQSXuGn1L6EUxCd-dLz_OINx3NTQGLmeIkAPg6vqvM-nlLk7z6YcMoYdHoJGRLJEWapcg5F9vhyg2D5BRBWyHhbr5PFf2rWTvUlGmD9u-mACbkQHxTmcyx8Ibn7atrNgyUnyDriUUeTyimOBhu4VeIlSwlouXpTtALKwtvMPsyfv7jTv5MlUDjc" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-5xl opacity-80 group-hover:scale-110 transition-transform">play_circle</span>
                </div>
              </div>
              <p className="font-body-md text-on-surface-variant italic mb-6">&quot;El informe es tan completo que la constructora no tuvo excusas para no aceptar los arreglos. Muy recomendado.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-variant rounded-full overflow-hidden">
                  <img alt="Portrait of a satisfied customer" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHY5I-j4Fvt2AQMNrBUq7SvjEYWOa8bFPaue3raer6ILzWDRquZQcj12GjsjA7Ils68is2vp4UDwC27EzjSK8aInW0u8ycM88KmACOYVNJJPX6PYMEubK_bNSx8rIKjGLUZ1Wky3H925G8v35XIcN-RezCTZ2gbMdVKJH5itpTY6qv9Ppio90W-cuQkyzyXSr9xJtdzN4pfZp0BBnnyUeS3QtKuOXsHeppTvwvfHkbJIH1B6zUTjR-nx9J9MfAblUZNsMcf-6ETUU" />
                </div>
                <div>
                  <p className="font-label-bold text-primary">Ricardo Torres</p>
                  <p className="text-xs text-on-surface-variant">Propietario en Surco</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop opacity-0 fade-in-up">
        <div className="max-w-container-max mx-auto bg-surface-container rounded-3xl p-10 md:p-20 overflow-hidden relative shadow-soft border border-outline-variant/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="flex justify-center fade-in-up">
              <img alt="3D mockup of the TuDepaCheck 10-point inspection guide" className="w-full max-w-md drop-shadow-2xl rotate-[-3deg] hover:rotate-0 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLsTZzDfx6PKSgQ4cg_gzSlk0iYF-ZUdgWP5yueM8AV-6yQ8zmhKUfOFR0xizlsLZ3sB7N173CgU1itFtgEye2qbi8bGNL2ZmN7mJ_vsKAEgiqRn1Ihs0icdfG6fTeXdoBz9ankEVw70f6m-TNdF7j6jASmLEwzs7Cebz1HCkavCip3502mx21BZYhH-6x0hKQXIu5pdHuAcnM4ED_xYgMQW_rB9s40Baq3Io7lZlbs7fSizfO7WFXL-Tw" />
            </div>
            <div>
              <h2 className="font-display text-headline-lg text-primary mb-6">¿Aún falta para que te entreguen tu departamento?</h2>
              <p className="font-body-lg text-on-surface-variant mb-8">
                Prepárate con tiempo. Descarga nuestra guía gratuita de los 10 puntos críticos que debes revisar tú mismo el día de la entrega. Evita sorpresas desagradables.
              </p>
              <form className="space-y-4 max-w-md">
                <div className="flex flex-col md:flex-row gap-4">
                  <input className="flex-1 px-4 py-3 rounded-lg border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Nombre" type="text" />
                  <input className="flex-1 px-4 py-3 rounded-lg border border-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Email" type="email" />
                </div>
                <button className="w-full bg-secondary-container text-on-secondary-container font-label-bold py-4 rounded-lg pulse-cta shadow-soft hover:opacity-95" type="submit">
                  Descargar Guía Gratuita
                </button>
              </form>
              <p className="text-caption text-on-surface-variant mt-4 text-center md:text-left">No enviamos spam. Tu información está segura con nosotros.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
