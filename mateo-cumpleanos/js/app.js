/* =========================================================
   Mis 30 - Mateo · Punto de entrada
   ========================================================= */

import { EVENT } from "./config.js";
import { initCountdown } from "./countdown.js";
import { initModals } from "./modals.js";
import { initCalendar } from "./calendar.js";
import { initScrollEffects } from "./scroll-effects.js";

initCountdown(document.querySelector(".countdown"), EVENT.start);
initModals();
initCalendar();
initScrollEffects();
