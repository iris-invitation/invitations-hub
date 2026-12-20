import { initCountdown } from './modules/countdown.js';
import { initYouTubeMusic } from './modules/music.js';
import { initWhatsAppRSVP } from './modules/whatsapp.js';

async function bootstrapInvitation() {
  try {
    const response = await fetch('data/invitation.json');
    if (!response.ok) throw new Error('No se pudo cargar invitation.json');
    const data = await response.json();

    renderContent(data);
    initCountdown(data.event.dateISO);
    initSectionReveal();
    initYouTubeMusic(data.music);
    initWhatsAppRSVP(
      data.rsvp,
      `${data.honoree.firstName} ${data.honoree.lastName}`.trim()
    );
  } catch (error) {
    console.error('Error iniciando la invitación:', error);
  }
}

function renderContent(data) {
  // Meta & Portada
  setText('edition-label', data.meta.editionLabel);
  setText('issue-tag', data.meta.issueTag);
  setText('honoree-first', data.honoree.firstName);
  setText('honoree-last', data.honoree.lastName);
  setText('hero-age', data.honoree.age);
  setText('hero-date', `${data.event.dayNumber} · ${data.event.monthYear}`);
  setText('hero-city', data.event.city);

  // Manifiesto
  setText('manifesto-eyebrow', data.manifesto.eyebrow);
  setText('manifesto-quote', `“${data.manifesto.quote}”`);
  setText('manifesto-signature', data.manifesto.signature);

  // Fecha
  setText('event-month-year', data.event.monthYear);
  setText('event-day-time', `${data.event.dayOfWeek} · ${data.event.timeLabel}`);
  setText('event-day-number', data.event.dayNumber);

  // Itinerario
  const itineraryList = document.getElementById('itinerary-list');
  if (itineraryList && Array.isArray(data.itinerary)) {
    itineraryList.innerHTML = data.itinerary
      .map(
        (item) => `
        <li class="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8">
          <span class="w-20 shrink-0 font-serif text-xl text-blush">${item.time}</span>
          <div>
            <h3 class="font-serif text-xl text-champagne">${item.title}</h3>
            <p class="mt-1 text-sm text-champagne/75">${item.detail}</p>
          </div>
        </li>`
      )
      .join('');
  }

  // Ubicación y Dress Code
  setText('venue-name', data.venue.name);
  setText('venue-address', data.venue.address);
  const mapsLink = document.getElementById('venue-maps-link');
  if (mapsLink) mapsLink.href = data.venue.mapsUrl;

  setText('dresscode-title', data.venue.dressCode.title);
  setText('dresscode-note', data.venue.dressCode.note);

  // Galería editorial con desplazamiento sutil en la tarjeta central
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid && Array.isArray(data.gallery)) {
    galleryGrid.innerHTML = data.gallery
      .map(
        (photo, index) => `
        <figure class="gallery-card ${index === 1 ? 'gallery-card-offset' : ''}">
          <div class="aspect-[4/5] overflow-hidden border border-ink/15 bg-champagne">
            <picture>
              <source type="image/webp" srcset="${photo.webp}" sizes="${photo.sizes}" />
              <img
                src="${photo.fallback}"
                srcset="${photo.jpg}"
                sizes="${photo.sizes}"
                width="${photo.width}"
                height="${photo.height}"
                alt="${photo.alt}"
                loading="lazy"
                decoding="async"
                class="editorial-photo h-full w-full object-cover"
              />
            </picture>
          </div>
          <figcaption class="mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ink/75">
            <span>${photo.caption}</span>
            <span class="text-burgundy">✦</span>
          </figcaption>
        </figure>`
      )
      .join('');
  }

  // RSVP & Cierre
  setText('rsvp-deadline', data.rsvp.deadlineText);
  setText('rsvp-closing', data.rsvp.closingNote);
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.textContent = value;
}

function initSectionReveal() {
  const targets = document.querySelectorAll('main section, footer');
  targets.forEach((el) => el.classList.add('reveal-block'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}   
document.addEventListener('DOMContentLoaded', bootstrapInvitation);

