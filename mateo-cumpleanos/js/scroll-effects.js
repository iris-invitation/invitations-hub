/* =========================================================
   Efectos de scroll · parallax de portada + difuminado inferior
   ========================================================= */

const FADE_THRESHOLD = 24;
const PARALLAX_FACTOR = 0.12;
const PARALLAX_MAX = 30;

export function initScrollEffects() {
  const heroImage = document.querySelector(".hero__media img");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let lastY = window.scrollY;
  let ticking = false;

  const updateParallax = () => {
    if (!heroImage || reduceMotion.matches) return;
    const shift = Math.min(window.scrollY * PARALLAX_FACTOR, PARALLAX_MAX);
    heroImage.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
  };

  const updateFade = () => {
    const y = window.scrollY;
    const delta = y - lastY;

    if (Math.abs(delta) > 2) {
      const nearBottom =
        y + window.innerHeight >=
        document.documentElement.scrollHeight - 8;
      const show = delta > 0 && y > FADE_THRESHOLD && !nearBottom;

      document.body.classList.toggle("is-scrolling-down", show);
      lastY = y;
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(() => {
      updateFade();
      updateParallax();
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateParallax, { passive: true });

  reduceMotion.addEventListener?.("change", () => {
    if (reduceMotion.matches) {
      heroImage?.style.removeProperty("--parallax-y");
    } else {
      updateParallax();
    }
  });

  updateParallax();
}
