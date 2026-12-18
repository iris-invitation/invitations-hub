/* =========================================================
   Mis 30 - Mateo · Configuración del evento
   ---------------------------------------------------------
   Todo lo que cambia de un evento a otro vive acá.
   Para producción: cambiar `whatsapp.number` al número real.
   ========================================================= */

const WHATSAPP_NUMBERS = {
  test: "59174535528",
  real: "59171234567",
};

export const EVENT = {
  title: "Mis 30 - Mateo",
  greeting: "¡Llegaron los 30!",
  start: "2026-12-19T19:00:00-04:00",
  end: "2026-12-20T01:00:00-04:00",
  venue: "Quinta “El Mirador”",
  coordinates: "-21.5355, -64.7296",
  coords: { lat: -21.5355, lng: -64.7296 },

  whatsapp: {
    // Número de pruebas acordado para esta primera entrega.
    number: WHATSAPP_NUMBERS.test,
    display: "+591 74535528",
  },

  calendar: {
    startLocal: "20261219T190000",
    endLocal: "20261220T010000",
    startUtc: "20261219T230000Z",
    endUtc: "20261220T050000Z",
    timezone: "America/La_Paz",
  },
};

export const MAPS = {
  embed:
    "https://maps.google.com/maps?q=-21.5355,-64.7296&z=16&hl=es&output=embed",
  link: "https://maps.google.com/?q=-21.5355,-64.7296",
};

/** Mensaje que se envía por WhatsApp con nombre y apellido. */
export function buildWhatsappMessage(firstName, lastName) {
  return `¡Hola Mateo! Confirmo que voy a tus 30, soy ${firstName} ${lastName}. ¡Nos vemos el 19!`;
}

/** URL de WhatsApp con el mensaje ya codificado. */
export function buildWhatsappUrl(text) {
  return `https://wa.me/${EVENT.whatsapp.number}?text=${encodeURIComponent(text)}`;
}
