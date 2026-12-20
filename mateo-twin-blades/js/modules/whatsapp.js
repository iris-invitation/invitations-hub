function normalizePhone(phone) {
    return String(phone ?? '').replace(/[^\d]/g, '');
}

/**
 * Construye un enlace de WhatsApp con el resumen de la confirmación RSVP.
 *
 * @param {string} phone Número de WhatsApp (sin + ni espacios).
 * @param {{ name?: string, attendance?: string, guests?: string|number, message?: string }} payload
 * @returns {string}
 */
export function buildWhatsAppUrl(phone, payload = {}) {
    const number = normalizePhone(phone);
    const name = String(payload.name ?? '').trim();
    const isAttending = payload.attendance === 'yes';
    const guests = String(payload.guests ?? '1');
    const guestCount = Number(guests);
    const guestLabel = `${guests} ${guestCount === 1 ? 'persona' : 'personas'}`;
    const message = String(payload.message ?? '').trim();

    let text = isAttending
        ? `¡Hola! Soy ${name}. Confirmo mi asistencia para ${guestLabel}.`
        : `¡Hola! Soy ${name}. Lamento avisar que no podré asistir.`;

    if (message) {
        text += ` Mensaje: ${message}`;
    }

    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/**
 * Abre WhatsApp en una nueva pestaña con la confirmación del invitado.
 *
 * @param {string} phone Número de WhatsApp (sin + ni espacios).
 * @param {{ name?: string, attendance?: string, guests?: string|number, message?: string }} payload
 * @returns {string} URL generada.
 */
export function openWhatsAppConfirmation(phone, payload = {}) {
    const url = buildWhatsAppUrl(phone, payload);
    window.open(url, '_blank', 'noopener,noreferrer');
    return url;
}
