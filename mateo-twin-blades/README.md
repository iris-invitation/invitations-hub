# Cumpleaños de Mateo · Mis 13 Años — Invitación digital

Página estática mobile-first, sin frameworks de JS ni paso de build para
publicar. Usa Tailwind CSS precompilado, tipografías e iconos autoalojados y un
pasillo 3D en Canvas controlado por scroll.

URL de publicación:
`https://invitations-hub.irisinvitation100.workers.dev/mateo-twin-blades/`

## Ver localmente

Desde la raíz del repo:

```bash
python3 -m http.server 4173
```

Abrir `http://localhost:4173/mateo-twin-blades/`. Necesita servirse por HTTP
porque usa módulos ES y `fetch` del JSON.

## Estructura

```text
mateo-twin-blades/
├── index.html
├── assets/
│   ├── audio/                    Audio opcional (añadir theme.mp3 para activarlo)
│   ├── fonts/                    Orbitron + Inter (woff2, subset latin)
│   ├── icons/fontawesome/        Font Awesome 6.4.0 local (CSS + woff2)
│   └── images/og-image.jpg       Imagen Open Graph 1200 × 630
├── css/
│   ├── fonts.css                 @font-face autoalojado
│   ├── tailwind.css              Generado con `npm run build:css:twin`
│   ├── style.css                 Pasillo, compuertas, paneles y animaciones
│   └── responsive.css            Ajustes para tablet y móvil
├── data/invitation.json          Textos, fecha, lugar, WhatsApp y audio
└── js/
    ├── main.js                   Carga del JSON, eventos y motor 3D en Canvas
    └── modules/                  countdown, music, whatsapp
```

## Editar contenido

Todo el texto y la configuración están en `data/invitation.json`:

- `targetDateISO`: fecha objetivo de la cuenta regresiva (`2027-01-16T16:00:00`).
- `mapUrl`: enlace del botón **Ver ubicación**.
- `whatsappNumber`: número para `https://wa.me/` (sin `+` ni espacios).
- `audioPath` y `musicEnabled`: música opcional. El MP3 no se incluye; una vez
  agregado en `assets/audio/theme.mp3`, cambiar `musicEnabled` a `true`.

Pendiente antes de compartir: `whatsappNumber` tiene el placeholder
`59170000000`, y `location`, `address` y `mapUrl` usan datos de ejemplo.
Reemplazarlos por los datos reales del evento.

## Editar estilos

`css/tailwind.css` es generado. Si se agregan clases de Tailwind en
`index.html` o en `js/main.js`, recompilar desde la raíz del hub:

```bash
npm run build:css:twin
```

`css/style.css` y `css/responsive.css` se editan directamente.

## Optimizaciones para despliegue

- Tailwind compilado y minificado (sin CDN): ~14 KB de CSS.
- Orbitron e Inter autoalojadas en `.woff2` (subset latin) con `preload`.
- Font Awesome 6.4.0 local (solo se cargan los woff2 de los estilos usados).
- Imagen Open Graph 1200 × 630 con `og:url`, `og:image`, `twitter:card` y
  descripciones absolutas al dominio de producción.
- `meta robots noindex, nofollow` y cabeceras de caché definidas en `_headers`.
- Audio desactivado por defecto para no generar peticiones 404 si no existe el
  MP3.
