import { useState } from 'react'

const FAQS = [
  {
    q: '¿Realmente necesito una inspección si mi departamento es de estreno?',
    a: 'Absolutamente. Más del 78% de los departamentos nuevos presentan fallas de acabados, descuadres o problemas eléctricos. Si firmas el acta sin revisar, tú asumes el costo.',
  },
  {
    q: '¿Qué pasa si la inmobiliaria no me deja entrar con un ingeniero?',
    a: 'Como propietario, tienes el derecho legal de asistir a la entrega con un asesor técnico de tu confianza. Nosotros te acompañamos en calidad de asesores.',
  },
  {
    q: '¿El informe que me entregan tiene validez legal?',
    a: 'Sí. Nuestro informe detallado va firmado por un Ingeniero Colegiado (CIP), lo que le otorga peso técnico y legal para exigir a la constructora el levantamiento de observaciones.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="bg-surface font-body-md text-on-background m-0 p-0 overflow-x-hidden pt-24">
      <main className="w-full">
        {/* Section 1: FAQ Hero */}
        <section className="relative py-section-padding px-margin-mobile md:px-margin-desktop flex flex-col items-center justify-center text-center bg-surface overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-container rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
          </div>
          <div className="z-10 max-w-4xl">
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4 blur-to-focus fade-in-up">
              Resolvemos tus dudas antes de la inspección
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto fade-in-up" style={{ animationDelay: '0.2s' }}>
              Tu inversión inmobiliaria merece seguridad. Aquí encontrarás respuestas técnicas y legales sobre el proceso de entrega de tu nuevo departamento.
            </p>
          </div>
        </section>

        {/* Section 2: Accordion Section */}
        <section className="bg-surface py-section-padding px-margin-mobile md:px-margin-desktop">
          <div className="max-w-[800px] mx-auto fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="space-y-2">
              {FAQS.map((faq, index) => {
                const isActive = openIndex === index;
                return (
                  <div key={index} className={`accordion-item border-b border-outline-variant hover:bg-surface-container-low transition-colors duration-200 ${isActive ? 'active' : ''}`}>
                    <button 
                      className="w-full flex items-center justify-between py-6 px-4 text-left group focus:outline-none" 
                      onClick={() => toggleAccordion(index)}
                    >
                      <span className="font-headline-md text-body-lg md:text-headline-md text-primary pr-8">{faq.q}</span>
                      <span className={`material-symbols-outlined text-secondary chevron-icon transition-transform duration-500 ease-in-out ${isActive ? 'rotate-180' : ''}`}>
                        expand_more
                      </span>
                    </button>
                    <div className="accordion-content">
                      <div className="px-4 pb-6">
                        <p className="text-body-md text-on-surface-variant border-l-4 border-secondary pl-4 py-2">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: CTA Card */}
        <section className="py-section-padding px-margin-mobile md:px-margin-desktop bg-surface-container-low">
          <div className="max-w-container-max mx-auto fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="bg-primary-container rounded-[12px] p-10 md:p-16 flex flex-col items-center text-center shadow-lg relative overflow-hidden">
              {/* Subtle Decorative Background */}
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>help_center</span>
              </div>
              <h2 className="font-headline-lg text-on-primary-container text-headline-lg-mobile md:text-headline-lg mb-6 z-10 text-white">
                ¿Tienes una duda más específica?
              </h2>
              <p className="font-body-md text-primary-fixed mb-10 max-w-xl z-10 text-white/80">
                Nuestros ingenieros especialistas están listos para asesorarte en tiempo real sobre tu caso particular.
              </p>
              <a className="z-10 group relative inline-flex items-center px-10 py-5 bg-secondary text-on-secondary font-label-bold text-label-bold rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 pulse-gold text-white" href="https://wa.me/51987654321" target="_blank" rel="noreferrer">
                <span className="material-symbols-outlined mr-2">chat</span>
                Chatear por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Inspection Context Image (Subtle) */}
        <section className="w-full h-[400px] relative mt-20">
          <img alt="Ingeniero profesional realizando inspección de acabados en departamento moderno" className="w-full h-full object-cover grayscale opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1l_YMumrt0MP3d-Vgcmy9COuNUO1OqIsI1rEzQB4rXqtAIRYqrAoSzgEMiHPxzgXcheMJ_sNNObFXFKixwfr1qmhn_xfrU7rPPfvF1RzMWBjoJsRPuopOC0ILjBd6YvnV15j2w91S5NYlGYOCKS8cXmSoNPhVP2WON153_cXQuu1bIcXX_mzPy1tMo_17BKt-on0mgXhhU7hhs6fv-2nyrr2eM1kYhzPUYD8uqc7NK86uKs08vSYog8pDhRNWIWA1q_49aI4Eml0"/>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface"></div>
        </section>
      </main>
    </div>
  )
}
