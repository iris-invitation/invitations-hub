/** Config de Tailwind para sofia-cumpleanos (CSS precompilado, sin CDN). */
module.exports = {
  content: [
    "./sofia-cumpleanos/index.html",
    "./sofia-cumpleanos/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        champagne: "#F6EFE6",
        blush: "#E8CFCB",
        burgundy: "#5E1924",
        ink: "#141112",
      },
      fontFamily: {
        serif: ['"Bodoni Moda"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
};
