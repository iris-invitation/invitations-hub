/* =========================================================
   Cuenta regresiva
   ========================================================= */

const pad = (value) => String(value).padStart(2, "0");

export function initCountdown(root, targetIso) {
  if (!root) return;

  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) return;

  const fields = {
    days: root.querySelector('[data-countdown="days"]'),
    hours: root.querySelector('[data-countdown="hours"]'),
    minutes: root.querySelector('[data-countdown="minutes"]'),
    seconds: root.querySelector('[data-countdown="seconds"]'),
  };

  if (Object.values(fields).some((field) => !field)) return;

  const last = {};
  let intervalId = null;

  const set = (key, value) => {
    if (last[key] === value) return;
    fields[key].textContent = value;
    last[key] = value;
  };

  const stop = (label) => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    root.setAttribute("aria-label", label);
  };

  const tick = () => {
    const remaining = target - Date.now();

    if (remaining <= 0) {
      set("days", "00");
      set("hours", "00");
      set("minutes", "00");
      set("seconds", "00");
      stop("El cumpleaños de Mateo ya comenzó.");
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);

    set("days", pad(Math.floor(totalSeconds / 86400)));
    set("hours", pad(Math.floor((totalSeconds % 86400) / 3600)));
    set("minutes", pad(Math.floor((totalSeconds % 3600) / 60)));
    set("seconds", pad(totalSeconds % 60));
  };

  tick();
  intervalId = window.setInterval(tick, 1000);
}
