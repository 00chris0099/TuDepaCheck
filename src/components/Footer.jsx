import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/sobre-nosotros', label: 'El Inspector' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="logo" style={{ marginBottom: '0.75rem' }}>
              <div className="logo-icon-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="logo-text-white">TuDepaCheck</span>
            </div>
            <p>Ingenieros colegiados CIP que protegen tu inversión inmobiliaria en Lima. Inspecciones técnicas rigurosas con informe en 3 horas.</p>
          </div>

          {/* Navigation */}
          <div>
            <p className="footer-heading">Navegación</p>
            <div className="footer-links">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link">{link.label}</Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="footer-heading">Servicios</p>
            <div className="footer-links">
              <span className="footer-link">Electricidad</span>
              <span className="footer-link">Sanitarios</span>
              <span className="footer-link">Acabados</span>
              <span className="footer-link">Medición</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="footer-heading">Contacto</p>
            <div className="footer-links">
              <a href="https://wa.me/51999999999" className="footer-link" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="mailto:hola@tudepacheck.com" className="footer-link">hola@tudepacheck.com</a>
              <span className="footer-link">Lima Metropolitana</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TuDepaCheck. Todos los derechos reservados.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/legal" className="footer-link">Términos</Link>
            <Link to="/legal" className="footer-link">Privacidad</Link>
            <Link to="/legal" className="footer-link">Reclamaciones</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
