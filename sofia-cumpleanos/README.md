# El Brindis del Año · Valeria Mendoza — Invitación digital

Página estática mobile-first, sin frameworks de JS ni paso de build para
publicar. Usa Tailwind CSS precompilado y tipografías autoalojadas.

URL de publicación:
`https://invitations-hub.irisinvitation100.workers.dev/sofia-cumpleanos/`

## Ver localmente

Desde la raíz del repo:

```bash
python3 -m http.server 4173
```

Abrir `http://localhost:4173/sofia-cumpleanos/`. Necesita servirse por HTTP
porque usa módulos ES y `fetch` del JSON.

## Estructura

```text
sofia-cumpleanos/
├── index.html
├── assets/
│   ├── fonts/              Bodoni Moda (normal + italic) y Plus Jakarta Sans
│   └── images/             Hero, galería y og-image en WebP + JPG responsive
├── css/
│   ├── fonts.css           @font-face autoalojado
│   ├── tailwind.css        Generado con `npm run build:css`
│   ├── style.css
│   └── responsive.css
├── data/invitation.json    Textos, fechas, itinerario, galería, música y RSVP
├── js/
│   ├── main.js             Carga el JSON y renderiza la invitación
│   └── modules/            countdown, music, whatsapp
└── _source/                Originales .jpeg sin optimizar (no se despliegan)
```

## Editar contenido

Todo el texto y la configuración están en `data/invitation.json`.

Pendiente antes de compartir: `rsvp.whatsappPhone` tiene el placeholder
`59170000000`; reemplazarlo por el número real.

## Editar estilos

`css/tailwind.css` es generado. Si se agregan clases de Tailwind en
`index.html` o en `js/main.js`, recompilar desde la raíz:

```bash
npm run build:css
```

## Optimizaciones

- Tailwind compilado (sin CDN): ~14 KB de CSS frente a ~400 KB de JS del CDN.
- Fuentes autoalojadas en woff2 (subset latin) con `preload` y `font-display: swap`.
- Imágenes en WebP con fallback JPG, `srcset`/`sizes`, `width`/`height`, lazy
  loading en galería y `fetchpriority="high"` en el retrato principal.
- Imagen Open Graph 1200 × 630 (`assets/images/og-image.jpg`) con
  `og:url`/`og:image` absolutas.
