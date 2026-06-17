import { useState, useEffect } from 'react'

export default function Legal() {
  const [activeTab, setActiveTab] = useState('terms')

  useEffect(() => {
    // Smooth scroll to top of content for mobile
    if (window.innerWidth < 768) {
        const nav = document.getElementById('legal-nav')
        if (nav) {
            window.scrollTo({
                top: nav.offsetTop,
                behavior: 'smooth'
            });
        }
    }
  }, [activeTab])

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Su requerimiento ha sido registrado. Un representante de TuDepaCheck se pondrá en contacto con usted en un plazo máximo de 15 días calendario.');
    return false;
  }

  return (
    <div className="bg-background font-body-md text-on-surface leading-relaxed pt-24 min-h-screen">
      {/* 1. Legal Header */}
      <header className="bg-surface-container-low py-12 md:py-[60px] text-center border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <h1 className="font-display text-headline-lg md:text-display text-primary mb-4">
            Centro de Transparencia Legal
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Reglas claras para proteger tu inversión y tus datos. En TuDepaCheck garantizamos integridad en cada inspección estructural.
          </p>
        </div>
      </header>

      {/* 2. Tab Navigation */}
      <nav id="legal-nav" className="sticky top-[80px] bg-background/95 backdrop-blur-sm z-40 border-b border-outline-variant shadow-sm">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <ul className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-12">
            <li>
              <button 
                className={`py-6 px-4 font-label-bold text-label-bold transition-all hover:text-primary whitespace-nowrap ${activeTab === 'terms' ? 'active-tab' : 'text-on-surface-variant'}`}
                onClick={() => setActiveTab('terms')}
              >
                Términos y Condiciones
              </button>
            </li>
            <li>
              <button 
                className={`py-6 px-4 font-label-bold text-label-bold transition-all hover:text-primary whitespace-nowrap ${activeTab === 'privacy' ? 'active-tab' : 'text-on-surface-variant'}`}
                onClick={() => setActiveTab('privacy')}
              >
                Políticas de Privacidad
              </button>
            </li>
            <li>
              <button 
                className={`py-6 px-4 font-label-bold text-label-bold transition-all hover:text-primary whitespace-nowrap ${activeTab === 'complaint' ? 'active-tab' : 'text-on-surface-variant'}`}
                onClick={() => setActiveTab('complaint')}
              >
                Libro de Reclamaciones
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* 3. Legal Content Container */}
      <main className="max-w-[800px] mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-20">
        <div className="bg-surface-container-lowest rounded-xl p-8 md:p-16 shadow-lg border border-outline-variant/30">
          
          {/* Tab 1: Terms */}
          <section className={`tab-content legal-editorial ${activeTab === 'terms' ? 'active' : ''}`} id="terms">
            <h2 className="font-headline-lg text-headline-lg text-primary text-center">Términos y Condiciones del Servicio TuDepaCheck</h2>
            <div className="mt-8 text-on-surface-variant leading-[1.8]">
              <h3>1. Alcance de la Inspección</h3>
              <p>
                El servicio prestado por TuDepaCheck consiste en una evaluación visual y técnica de la integridad estructural y acabados de la unidad inmobiliaria solicitada. Nuestros ingenieros certificados emiten un informe técnico detallado basado en las normas del Reglamento Nacional de Edificaciones (RNE) vigente en Perú. No incluye pruebas destructivas de materiales salvo solicitud expresa y presupuesto adicional.
              </p>
              <h3>2. Entrega del Informe</h3>
              <p>
                TuDepaCheck se compromete a entregar el reporte digital en un plazo máximo de 48 horas hábiles posteriores a la visita presencial. El documento será enviado vía correo electrónico en formato PDF con firma digital, garantizando la inalterabilidad de los hallazgos técnicos.
              </p>
              <h3>3. Políticas de Reprogramación y Cancelación</h3>
              <p>
                Las reprogramaciones deben ser notificadas con al menos 24 horas de antelación. En caso de cancelaciones dentro de las 12 horas previas a la cita, se aplicará un cargo del 20% del valor total del servicio por gastos operativos y de desplazamiento del personal técnico.
              </p>
              <div className="mt-12 pt-8 border-t border-outline-variant text-caption">
                Última actualización: 14 de Octubre de 2026.
              </div>
            </div>
          </section>

          {/* Tab 2: Privacy */}
          <section className={`tab-content legal-editorial ${activeTab === 'privacy' ? 'active' : ''}`} id="privacy">
            <h2 className="font-headline-lg text-headline-lg text-primary text-center">Políticas de Privacidad y Protección de Datos</h2>
            <div className="mt-8 text-on-surface-variant leading-[1.8]">
              <h3>Cumplimiento Legal</h3>
              <p>
                En cumplimiento de la <strong>Ley N° 29733 - Ley de Protección de Datos Personales</strong> y su Reglamento, TuDepaCheck informa que los datos proporcionados por el usuario serán incorporados en nuestro banco de datos de titularidad de la empresa para fines estrictamente comerciales y de servicio.
              </p>
              <h3>Uso de la Información</h3>
              <p>
                La información recopilada (nombres, documentos de identidad, planos de propiedad) se utiliza exclusivamente para la elaboración del informe de inspección y la gestión administrativa de la contratación. Garantizamos que TuDepaCheck no vende ni cede sus bases de datos a terceros con fines publicitarios. Usted puede ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación y Oposición) escribiéndonos a legal@tudepacheck.pe.
              </p>
              <div className="mt-12 relative h-48 overflow-hidden rounded-lg">
                <img alt="Security and data protection concept" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdZ3lUOJOXYFMsDMEn1-E1sQGsqOTTTEIWjQjknIBb16dEaSc40aQP4p4ukfeLf_jaMx6Whs4pP39UV4ck_b5GQft4CO_bWYQMBPHE34mA8Cb9sTJXbQheHq0jLQ7QW4SbwTt6qJaD5xidsXEIYaNxUonDXBXXi9_UhIQ9XzZPoPeCpcdigAvGhyOujHEpBIl93WHaGuiNT2xNCCJVxh_OHVib3oAWISSyjdd13ZbtQANMxjkHyHI7GG4Gw-ROj0ppFJTRlO9OPAE"/>
              </div>
            </div>
          </section>

          {/* Tab 3: Complaint Book */}
          <section className={`tab-content ${activeTab === 'complaint' ? 'active' : ''}`} id="complaint">
            <div className="bg-surface-container-low p-6 md:p-10 rounded-xl border border-outline-variant">
              <div className="flex items-center gap-4 mb-6">
                <span className="material-symbols-outlined text-4xl text-primary">menu_book</span>
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary m-0">Libro de Reclamaciones Virtual</h2>
                  <p className="text-caption text-on-surface-variant">Conforme a lo establecido en el Código de Protección y Defensa del Consumidor (Ley N° 29571).</p>
                </div>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-primary">Fecha de Incidencia</label>
                    <input className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" type="date" required/>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-primary">DNI / CE</label>
                    <input className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Ej. 70123456" type="text" required/>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-primary">Nombre Completo</label>
                  <input className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Como aparece en su documento" type="text" required/>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-primary">Correo Electrónico</label>
                    <input className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="ejemplo@correo.com" type="email" required/>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-label-bold text-label-bold text-primary">Teléfono de Contacto</label>
                    <input className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="+51 999 999 999" type="tel" required/>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-primary">Tipo de Requerimiento</label>
                  <div className="flex gap-6 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input className="text-secondary focus:ring-secondary" name="type" type="radio" value="reclamo" required/>
                      <span className="text-body-md">Reclamo</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input className="text-secondary focus:ring-secondary" name="type" type="radio" value="queja" required/>
                      <span className="text-body-md">Queja</span>
                    </label>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-primary">Detalle del Reclamo/Queja</label>
                  <textarea className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Describa los hechos ocurridos..." rows="4" required></textarea>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-bold text-label-bold text-primary">Pedido del Consumidor</label>
                  <textarea className="bg-surface-container-lowest border border-outline rounded-lg p-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="¿Qué solución solicita?" rows="2" required></textarea>
                </div>
                <button className="w-full bg-primary text-on-primary font-label-bold text-label-bold py-4 rounded-lg shadow-sm hover:bg-primary-container transition-all flex justify-center items-center gap-2" type="submit">
                  <span className="material-symbols-outlined">send</span>
                  Enviar Hoja de Reclamación
                </button>
              </form>
            </div>
          </section>

        </div>
      </main>
    </div>
  )
}
