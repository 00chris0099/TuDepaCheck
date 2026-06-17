# TuDepaCheck

Landing page profesional para **TuDepaCheck**, servicio de inspección técnica y estructural de departamentos nuevos en Lima, Perú.

## Tecnologías

- **React 19** + **Vite 8**
- **Tailwind CSS** (CDN + Vite plugin)
- **Framer Motion** para animaciones
- **React Router DOM** para navegación SPA

## Estructura del Proyecto

```
src/
├── components/
│   ├── GlobalHeader.jsx    # Navbar fija con menú móvil
│   └── GlobalFooter.jsx    # Footer con columnas de navegación
├── views/
│   ├── Home.jsx            # Hero + Trust Bar + Problem/Solution + Social Proof
│   ├── Services.jsx        # Grid bento de servicios con 3D tilt
│   ├── About.jsx           # Perfil del ingeniero + filosofía
│   ├── BlogHub.jsx         # Blog con búsqueda y filtros por categoría
│   ├── BlogArticle.jsx     # Artículo individual con sidebar
│   ├── FAQ.jsx             # Acordeón de preguntas frecuentes
│   ├── Contact.jsx         # Formulario de contacto + datos
│   ├── Legal.jsx           # Términos, Privacidad, Libro de Reclamaciones
│   └── ThankYou.jsx        # Página de confirmación post-envío
├── index.css               # Estilos globales y animaciones
├── App.jsx                 # Router principal + transiciones de página
└── main.jsx                # Entry point con BrowserRouter
```

## Inicio Rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Características

- Diseño responsive (mobile-first)
- Animaciones de scroll con Intersection Observer
- Cursor personalizado en desktop
- Transiciones de página con Framer Motion
- Blog con búsqueda y filtros por categoría
- Formulario de contacto con validación
- SEO optimizado (meta tags, Open Graph, Schema.org)
- Custom cursor en desktop

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio |
| `/servicios` | Detalle de servicios de inspección |
| `/nosotros` | Perfil del ingeniero fundador |
| `/blog` | Hub del blog con artículos |
| `/blog/:slug` | Artículo individual |
| `/faq` | Preguntas frecuentes |
| `/contacto` | Formulario de contacto |
| `/legal` | Términos, privacidad y libro de reclamaciones |
| `/gracias` | Página de confirmación |

## Contacto

- **WhatsApp:** +51 987 654 321
- **Email:** hola@tudepacheck.pe
- **Ubicación:** Lima Metropolitana, Perú

## Licencia

© 2026 TuDepaCheck. Todos los derechos reservados.
