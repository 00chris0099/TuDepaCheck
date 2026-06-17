import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => {
    // Reading Progress Bar Logic
    const handleScroll = () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const pb = document.getElementById("progress");
        if (pb) pb.style.width = scrolled + "%";
    };
    
    window.addEventListener('scroll', handleScroll);

    // Magnetic Button Effect
    const btn = document.getElementById('magnetic-btn');
    if (btn) {
        const moveHandler = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.3}px) scale(1.02)`;
        };
        const leaveHandler = () => {
            btn.style.transform = 'translate(0px, 0px) scale(1)';
        };
        btn.addEventListener('mousemove', moveHandler);
        btn.addEventListener('mouseleave', leaveHandler);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();
    const btn = document.getElementById('magnetic-btn');
    const btnText = btn.querySelector('span');
    btnText.innerHTML = '<span class="flex items-center justify-center gap-2">Enviando... <span class="material-symbols-outlined animate-spin" style="font-variation-settings: \'FILL\' 1">sync</span></span>';
    
    setTimeout(() => {
        btn.style.backgroundColor = '#1A365D';
        btnText.innerHTML = '<span class="flex items-center justify-center gap-2">¡Recibido con éxito! <span class="material-symbols-outlined" style="font-variation-settings: \'FILL\' 1">check_circle</span></span>';
    }, 1500);
  }

  return (
    <div className="bg-surface font-body text-primary min-h-screen selection:bg-secondary selection:text-surface pt-24">
      {/* Reading Progress Bar */}
      <div className="reading-progress-bar" id="progress"></div>
      <main className="max-w-[1200px] mx-auto px-margin-desktop py-section-padding min-h-[80vh] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start w-full">
          {/* Left Column: Content & Details */}
          <div className="animate-fade-in-right opacity-0 space-y-12" style={{ animationFillMode: 'forwards' }}>
            <div className="space-y-6">
              <h1 className="font-display text-[48px] leading-[1.1] font-bold text-primary">
                ¿A punto de recibir tus llaves? Hablemos.
              </h1>
              <p className="text-on-surface-variant text-[18px] leading-[1.6] max-w-[500px]">
                Escríbenos para agendar tu Pre-Diagnóstico gratuito o coordinar la fecha exacta de tu inspección.
              </p>
            </div>

            {/* Contact Grid */}
            <div className="space-y-4">
              {/* Box 1 */}
              <div className="animate-fade-in-right opacity-0 stagger-1 p-6 rounded-xl border border-outline-variant bg-white hover:border-secondary transition-colors group" style={{ animationFillMode: 'forwards' }}>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[32px]">chat</span>
                  <div>
                    <h3 className="font-display font-semibold text-lg">WhatsApp Directo</h3>
                    <p className="text-on-surface-variant">+51 987 654 321</p>
                    <a className="text-secondary font-medium mt-2 inline-block hover:underline" href="https://wa.me/51987654321" target="_blank" rel="noreferrer">Chatear ahora →</a>
                  </div>
                </div>
              </div>
              
              {/* Box 2 */}
              <div className="animate-fade-in-right opacity-0 stagger-2 p-6 rounded-xl border border-outline-variant bg-white hover:border-secondary transition-colors" style={{ animationFillMode: 'forwards' }}>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[32px]">location_on</span>
                  <div>
                    <h3 className="font-display font-semibold text-lg">Área de Cobertura</h3>
                    <p className="text-on-surface-variant">Inspeccionamos departamentos en toda Lima Metropolitana.</p>
                  </div>
                </div>
              </div>

              {/* Box 3 */}
              <div className="animate-fade-in-right opacity-0 stagger-3 p-6 rounded-xl border border-outline-variant bg-white hover:border-secondary transition-colors" style={{ animationFillMode: 'forwards' }}>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary text-[32px]">schedule</span>
                  <div>
                    <h3 className="font-display font-semibold text-lg">Horarios de Atención</h3>
                    <p className="text-on-surface-variant">Lunes a Sábado de 8:00 am a 6:00 pm.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            <div className="bg-white p-10 rounded-[12px] shadow-[0_20px_40px_-5px_rgba(26,54,93,0.08)] border border-outline-variant relative overflow-hidden">
              {/* Subtle brand accent background decoration */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
              <form className="space-y-6 relative z-10" id="contact-form" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-primary/70">Nombre Completo</label>
                  <input className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-background focus:bg-white transition-all font-body" placeholder="Ej. Juan Pérez" required type="text"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-primary/70">Email de Contacto</label>
                  <input className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-background focus:bg-white transition-all font-body" placeholder="ejemplo@tuempresa.com" required type="email"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold uppercase tracking-wider text-primary/70">Distrito</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-background focus:bg-white transition-all font-body appearance-none">
                      <option>Miraflores</option>
                      <option>San Isidro</option>
                      <option>Surco</option>
                      <option>San Borja</option>
                      <option>Barranco</option>
                      <option>Otros</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold uppercase tracking-wider text-primary/70">Fecha Deseada</label>
                    <input className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-background focus:bg-white transition-all font-body" type="date"/>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-wider text-primary/70">Mensaje o Detalles Técnicos</label>
                  <textarea className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-background focus:bg-white transition-all font-body resize-none" placeholder="Cuéntanos sobre tu propiedad (Nro de dormitorios, m2, constructora...)" required rows="4"></textarea>
                </div>
                <button className="shimmer-btn relative w-full py-4 bg-secondary text-white font-bold rounded-lg transition-transform duration-300 ease-out overflow-hidden hover:scale-[1.02] active:scale-95 shadow-lg shadow-secondary/20" id="magnetic-btn" type="submit">
                  <span className="relative z-10">Enviar Consulta Técnica</span>
                </button>
              </form>
            </div>
            {/* Trust Badge */}
            <p className="mt-6 text-center text-on-surface-variant text-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              Tu información está protegida por protocolos de confidencialidad técnica.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
