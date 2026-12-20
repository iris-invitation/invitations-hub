export function initWhatsAppRSVP(rsvpConfig, honoreeName) {
  const form = document.getElementById('rsvp-form');
  if (!form || !rsvpConfig?.whatsappPhone) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('guest-name').value.trim();
    const attendance = document.getElementById('guest-attendance').value;
    const count = document.getElementById('guest-count').value;
    const note = document.getElementById('guest-note').value.trim();

    if (!name) return;

    const lines = [
      `Hola, soy *${name}*.`,
      `Sobre el cumpleaños de *${honoreeName}*: *${attendance}* (${count}).`,
    ];

    if (note) {
      lines.push(`Mensaje: "${note}"`);
    }

    const message = encodeURIComponent(lines.join('\n'));
    const cleanPhone = rsvpConfig.whatsappPhone.replace(/\D/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${message}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });
}