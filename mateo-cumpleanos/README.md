# Mis 30 · Mateo — Invitación digital

Implementación web de la invitación diseñada en Figma. Es una página estática,
mobile-first (diseño base de 390 px), sin frameworks ni paso de build.

## Cómo verla

```bash
python3 -m http.server 4173
```

Abrí `http://localhost:4173/mateo-cumpleanos/` en el navegador. Se recomienda probar en modo
dispositivo (390 × 844) y también en un celular real.

> El proyecto usa módulos ES (`<script type="module">`), por eso necesita
> servirse por HTTP. Abrir `index.html` con doble clic (`file://`) puede bloquear
> los módulos.

## Estructura

```text
mateo-cumpleanos/
├─ index.html
├─ assets/
│  ├─ fonts/        Inter + Playfair Display (woff2, self-hosted)
│  └─ img/          Portada, galería, OG image y mapa de respaldo
├─ css/
│  ├─ tokens.css    Colores, tipografía, radios, sombras y espacios
│  └─ styles.css    Layout y componentes
└─ js/
   ├─ config.js      Datos del evento (fecha, WhatsApp, lugar, mapas)
   ├─ countdown.js   Cuenta regresiva
   ├─ modals.js      Modales RSVP, mapa y calendario + accesibilidad
   ├─ calendar.js    Archivo .ics y enlace a Google Calendar
   ├─ scroll-effects.js  Parallax de portada + difuminado inferior
   └─ app.js         Punto de entrada
```

## Funcionalidades

- **Cuenta regresiva** a `2026-12-19 19:00` (America/La_Paz), con actualización
  cada segundo y estados de “ya comenzó”.
- **Confirmación por WhatsApp**: abre un modal, pide **Nombre** y **Apellido**,
  valida los campos y arma el mensaje:
  `¡Hola Mateo! Confirmo que voy a tus 30, soy [Nombre] [Apellido]. ¡Nos vemos el 19!`
- **Mapa dentro de la invitación**: el botón de ubicación abre un modal con un
  iframe de Google Maps centrado en `-21.5355, -64.7296`. Mientras carga (o si
  no hay conexión) se muestra un mapa estático de respaldo con un pin.
- **Agregar al calendario**: modal con dos opciones, Google Calendar y descarga
  de un archivo `.ics` (zona horaria `America/La_Paz`, recordatorio 2 h antes).
- **Cronograma** en timeline vertical con los cuatro hitos del evento.
- **Galería** asimétrica con las tres fotos reales.
- **Parallax** sutil de la portada y **difuminado inferior** al hacer scroll
  (20 % de la pantalla), implementados sin librerías.
- **Accesibilidad**: modales nativos `<dialog>`, foco atrapado, cierre con
  `Esc`, clic fuera, bloqueo de scroll y respeto por `prefers-reduced-motion`.

## Configuración

Todo lo que cambia de un evento a otro está en `js/config.js`.

### Número de WhatsApp

Ahora mismo está activo el **número de pruebas**: `+591 74535528`.

Cuando corresponda pasar a producción, cambiá:

```js
whatsapp: {
  number: "59171234567", // número real
  display: "+591 71234567",
},
```

El número real ya está guardado en `WHATSAPP_NUMBERS.real` para no olvidarlo.

### Fecha límite

La fecha visible es **viernes 11 de diciembre de 2026**. El botón de confirmación
sigue activo después de esa fecha, tal como se pidió.

### Open Graph

`index.html` incluye título, descripción e imagen para compartir por WhatsApp
(`assets/img/og-image.jpg`, 1200 × 630), con `og:url` y `og:image` absolutas
apuntando a `https://invitations-hub.irisinvitation100.workers.dev/mateo-cumpleanos/`.
WhatsApp necesita URLs completas para generar la tarjeta de vista previa.

## Decisiones de esta primera entrega

- **Fecha límite**: se muestra el **viernes 11 de diciembre de 2026** (en Figma
  figuraba el 12; se corrigió según las indicaciones).
- **WhatsApp**: número de pruebas activo. El número real queda guardado en
  `WHATSAPP_NUMBERS.real` para cambiarlo en un solo lugar.
- **Parallax**: se implementó una versión propia y liviana. La librería
  `img-auto-parallax` queda pendiente para una próxima iteración.
- **Contraste**: los textos dorados pequeños sobre fondo claro usan un dorado
  más oscuro (`--color-gold-text`) para cumplir accesibilidad; los acentos
  decorativos conservan el dorado original `#c8a252`.
- **Calendario**: se agregó un modal con Google Calendar y descarga `.ics`. El
  evento termina a la 01:00 del día siguiente; si la hora de fin cambia, se
  ajusta en `js/config.js`.

## Notas para la publicación

La invitación se publica en `/mateo-cumpleanos/` dentro del hub
(`https://invitations-hub.irisinvitation100.workers.dev/mateo-cumpleanos/`).

1. **Fotos originales**: la página usa solo las versiones optimizadas de
   `assets/img/` (JPG como fallback y WebP para navegadores modernos).
2. **Mapa**: el iframe de Google Maps requiere internet. El mapa estático de
   respaldo es de OpenStreetMap (crédito incluido en el modal). En producción,
   si se quiere evitar la dependencia de Google, se puede reemplazar por un
   iframe de OpenStreetMap o por la API de Google Maps con clave.
3. **Pruebas recomendadas**: iOS Safari y Android Chrome reales, sobre todo para
   el iframe del mapa, la descarga del `.ics` y la apertura de WhatsApp.
4. **WhatsApp**: el link se abre con `wa.me`; en escritorio abre WhatsApp Web.
   Probar con el número de pruebas antes de cambiar al real.
5. **Cache de WhatsApp**: después de publicar, si la tarjeta de vista previa no
   se actualiza, hay que esperar o forzar un nuevo scrape de la URL.

## Créditos

- Diseño de referencia: archivo de Figma “Mateo 30 - Demo”.
- Fotografías: material provisto para el evento.
- Tipografías: Inter y Playfair Display (Google Fonts, autoalojadas).
- Mapa de respaldo: © OpenStreetMap contributors.
