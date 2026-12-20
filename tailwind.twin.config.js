/** Config de Tailwind para mateo-twin-blades (CSS precompilado, sin CDN). */
module.exports = {
  content: [
    "./mateo-twin-blades/index.html",
    "./mateo-twin-blades/js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        obsidian: "#040406",
        saberBlue: "#00B4FF",
        saberRed: "#FF1111",
      },
    },
  },
};
