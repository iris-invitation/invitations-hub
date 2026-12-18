/* =========================================================
   Modales · RSVP, mapa y calendario
   ========================================================= */

import {
  buildWhatsappMessage,
  buildWhatsappUrl,
} from "./config.js";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function setScrollLock(locked) {
  document.documentElement.classList.toggle("modal-open", locked);
  document.body.classList.toggle("modal-open", locked);
}

function syncScrollLock() {
  const anyOpen = [...document.querySelectorAll("dialog")].some(
    (dialog) => dialog.open
  );
  setScrollLock(anyOpen);
}

function trapFocus(dialog) {
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const items = [...dialog.querySelectorAll(FOCUSABLE)].filter(
      (element) => element.offsetParent !== null
    );

    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  setScrollLock(true);
}

function setupDialog(dialog) {
  if (!dialog) return;

  trapFocus(dialog);

  // El evento `close` puede llegar tarde en algunos navegadores; el
  // observer mantiene el bloqueo de scroll sincronizado con el estado real.
  const observer = new MutationObserver(syncScrollLock);
  observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });

  dialog.addEventListener("close", syncScrollLock);

  // Click en el fondo oscuro (fuera de la tarjeta) cierra el modal.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
}

function setupRsvpForm(dialog) {
  const form = dialog?.querySelector("#rsvp-form");
  if (!form) return;

  const firstName = form.elements.nombre;
  const lastName = form.elements.apellido;
  const firstError = document.getElementById("rsvp-first-error");
  const lastError = document.getElementById("rsvp-last-error");

  const setState = (input, error, isValid) => {
    if (isValid) {
      input.removeAttribute("aria-invalid");
    } else {
      input.setAttribute("aria-invalid", "true");
    }
    if (error) error.hidden = isValid;
  };

  const validate = (input, error) => {
    const value = input.value.trim().replace(/\s+/g, " ");
    const isValid = value.length >= 2;
    setState(input, error, isValid);
    return isValid ? value : null;
  };

  [firstName, lastName].forEach((input, index) => {
    const error = index === 0 ? firstError : lastError;

    input.addEventListener("input", () => {
      if (input.value.trim().length >= 2) {
        setState(input, error, true);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const first = validate(firstName, firstError);
    const last = validate(lastName, lastError);

    if (!first || !last) {
      (first ? lastName : firstName).focus();
      return;
    }

    const url = buildWhatsappUrl(buildWhatsappMessage(first, last));

    // Abrimos con un enlace real para que no lo bloquee el navegador.
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    dialog.close();
  });
}

export function initModals() {
  const rsvpDialog = document.getElementById("modal-rsvp");
  const mapDialog = document.getElementById("modal-map");
  const calendarDialog = document.getElementById("modal-calendar");
  const rsvpTrigger = document.getElementById("open-rsvp");
  const mapTrigger = document.getElementById("open-map");
  const calendarTrigger = document.getElementById("open-calendar");

  [rsvpDialog, mapDialog, calendarDialog].forEach(setupDialog);
  setupRsvpForm(rsvpDialog);
  syncScrollLock();

  rsvpTrigger?.addEventListener("click", () => {
    openDialog(rsvpDialog);
    window.requestAnimationFrame(() => {
      rsvpDialog?.querySelector("#rsvp-first")?.focus();
    });
  });

  const mapFrame = mapDialog?.querySelector("iframe[data-src]");

  mapFrame?.addEventListener("load", () => {
    if (!mapFrame.getAttribute("src")) return;
    mapDialog.querySelector(".map")?.classList.add("is-ready");
  });

  mapTrigger?.addEventListener("click", () => {
    openDialog(mapDialog);
    if (mapFrame && !mapFrame.getAttribute("src")) {
      mapFrame.setAttribute("src", mapFrame.dataset.src);
    }
  });

  calendarTrigger?.addEventListener("click", () => {
    openDialog(calendarDialog);
  });
}
