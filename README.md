# Iris Invitations Hub

Repositorio centralizado para el alojamiento y publicación de invitaciones
digitales de Iris Invitation.

Sitio estático publicado en Cloudflare Workers (Static Assets):

**https://invitations-hub.irisinvitation100.workers.dev/**

## Invitaciones publicadas

| Invitación | URL |
| --- | --- |
| Mis 30 · Mateo | `/mateo-cumpleanos/` |
| El Brindis del Año · Valeria (Sofia) | `/sofia-cumpleanos/` |
| Cumpleaños de Mateo · Mis 13 Años | `/mateo-twin-blades/` |

Las URLs antiguas con «ñ» (`/mateo_cumpleaños/`, `/sofia_cumpleaños/`) se
redirigen con 301 a las nuevas desde `_redirects`.

## Tecnologías

- HTML5
- CSS3
- Tailwind CSS 3 (precompilado, **sin CDN**)
- JavaScript (módulos ES nativos, sin frameworks)
- Cloudflare Workers · Static Assets

## Estructura del proyecto

```text
invitations-hub/
├── index.html                 Portada de Iris Invitation
├── 404.html
├── _headers                   Cabeceras HTTP y caché (Cloudflare)
├── _redirects                 Redirecciones de URLs antiguas
├── .assetsignore              Archivos que no se suben al deploy
├── package.json               Script para recompilar Tailwind
├── tailwind.config.js         Config de Tailwind para Sofia
├── tailwind.twin.config.js    Config de Tailwind para Mateo Twin Blades
├── tailwind.input.css
│
├── mateo-cumpleanos/
│   ├── index.html
│   ├── README.md
│   ├── assets/
│   │   ├── fonts/             Inter + Playfair Display (woff2)
│   │   └── img/               Portada, galería, OG image y mapa (webp + jpg)
│   ├── css/
│   │   ├── tokens.css
│   │   └── styles.css
│   └── js/                    config, countdown, modals, calendar, scroll-effects, app
│
├── sofia-cumpleanos/
│   ├── index.html
│   ├── assets/
│   │   ├── fonts/             Bodoni Moda + Plus Jakarta Sans (woff2, subset latin)
│   │   └── images/            Hero, galería y og-image (webp + jpg responsive)
│   ├── css/
│   │   ├── fonts.css          @font-face autoalojado
│   │   ├── tailwind.css       Generado por `npm run build:css`
│   │   ├── style.css
│   │   └── responsive.css
│   ├── data/invitation.json   Contenido del evento
│   ├── js/                    main + módulos countdown, music, whatsapp
│   └── _source/               Originales sin optimizar (excluidos del deploy)
│
└── mateo-twin-blades/
    ├── index.html
    ├── README.md
    ├── assets/
    │   ├── audio/           Audio opcional (vacío hasta añadir theme.mp3)
    │   ├── fonts/           Orbitron + Inter (woff2, subset latin, autoalojadas)
    │   ├── icons/           Font Awesome 6.4.0 local (CSS + woff2)
    │   └── images/          og-image.jpg 1200 × 630
    ├── css/
    │   ├── fonts.css        @font-face autoalojado
    │   ├── tailwind.css     Generado por `npm run build:css:twin`
    │   ├── style.css
    │   └── responsive.css
    ├── data/invitation.json   Contenido del evento
    └── js/                  main + módulos countdown, music, whatsapp
```

## Compilar Tailwind (si se editan clases de Sofia o de Mateo Twin Blades)

Los CSS de `sofia-cumpleanos/css/tailwind.css` y `mateo-twin-blades/css/tailwind.css`
ya están compilados y minificados. Si se agregan o cambian clases de Tailwind en
sus respectivos `index.html` o en `js/**`, hay que regenerarlos:

```bash
npm install
npm run build:css        # solo Sofia
npm run build:css:twin   # solo Mateo Twin Blades
npm run build            # ambos
```

`tailwind.config.js` escanea el HTML y los JS de Sofia; `tailwind.twin.config.js`
hace lo mismo para Mateo Twin Blades (incluye las clases que se inyectan
dinámicamente desde `js/main.js`).

## Publicación

El proyecto se despliega en Cloudflare Workers con Static Assets usando el
directorio raíz del repositorio.

- No hace falta build para publicar: el CSS ya está compilado en el repo.
- Cloudflare comprime (Brotli) y cachea los assets automáticamente.
- `_headers` define cabeceras de seguridad y caché:
  - Tipografías: 1 año `immutable`.
  - Imágenes: 7 días + `stale-while-revalidate`.
  - CSS/JS: revalidación con ETag (los cambios se ven al instante).
  - `X-Robots-Tag: noindex, nofollow` en todo el sitio.
- `_redirects` mantiene vivas las URLs antiguas con «ñ».
- `.assetsignore` evita subir `.git`, `README.md`, `node_modules`, el tooling
  y `sofia-cumpleanos/_source/`.

> Si el deploy sube una subcarpeta (por ejemplo `dist/`), mover `_headers`,
> `_redirects` y `.assetsignore` a esa carpeta.

## Optimizaciones aplicadas

- **Sofia**: se eliminó Tailwind Play CDN (~400 KB de JS y generación de CSS
  en el navegador) por un CSS compilado de ~14 KB.
- **Sofia**: Google Fonts reemplazado por 3 `.woff2` autoalojados (subset
  latin, ~127 KB en total) con `preload`.
- **Mateo Twin Blades**: Tailwind compilado (sin CDN, ~14 KB) y fuentes
  Orbitron + Inter autoalojadas en `.woff2` (subset latin) con `preload`.
- **Mateo Twin Blades**: Font Awesome 6.4.0 servido localmente (CSS + woff2
  de los estilos solid y regular), sin dependencias de CDN en runtime.
- **Imágenes**: versiones WebP + JPG responsive (`srcset`/`sizes`), con
  `width`/`height` para evitar layout shift. Originales de Sofia movidos a
  `_source/` y fuera del deploy.
- **LCP**: se precarga la portada correcta según el viewport
  (`imagesrcset`/`imagesizes`), sin descargar tamaños de más.
- **Open Graph**: `og:url`, `og:image` absolutas al dominio de producción,
  `twitter:card` y descripciones en las invitaciones. Sofia y Mateo Twin
  Blades tienen `og-image.jpg` 1200 × 630.
- **Privacidad**: `noindex, nofollow` en las invitaciones y en la portada.

## Datos pendientes antes de difundir

- **Mateo** (`mateo-cumpleanos/js/config.js`): sigue activo el número de
  WhatsApp de pruebas `+591 74535528`. El número real está guardado en
  `WHATSAPP_NUMBERS.real`.
- **Sofia** (`sofia-cumpleanos/data/invitation.json`): el campo
  `rsvp.whatsappPhone` tiene el placeholder `59170000000`. Reemplazar por el
  número real antes de compartir.
- **Mateo Twin Blades** (`mateo-twin-blades/data/invitation.json`):
  `whatsappNumber` tiene el placeholder `59170000000`, y `location`, `address`
  y `mapUrl` usan datos de ejemplo (`Salón Galaxia`). Reemplazarlos por los
  datos reales antes de compartir. El audio está desactivado
  (`"musicEnabled": false`) hasta añadir `assets/audio/theme.mp3`.
- Si cambia el dominio de publicación, actualizar `og:url`, `og:image` y
  `twitter:image` en los `index.html` y las URLs de este README.

## Convenciones

- Nombres de carpetas y archivos en minúsculas, sin espacios ni caracteres
  especiales (usar guiones; evitar «ñ» y tildes).
- Optimizar imágenes y multimedia antes de commitear.
- Los originales pesados van en `_source/` y se excluyen del deploy.
