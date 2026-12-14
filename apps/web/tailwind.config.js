const plugin = require('tailwindcss/plugin');
const tokens = require('./design/tokens');

// Cores, fontes e raios vêm de design/temas.json. Não escreva valores aqui:
// mude o tema lá e todas as páginas acompanham. Ver Arquitetura-Design.md.
tokens.validarTemas();

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: tokens.coresTailwind(),
      borderRadius: tokens.raiosTailwind(),
      fontFamily: tokens.fontesTailwind(),
    },
  },
  plugins: [
    // Variáveis CSS de cada tema (:root para o padrão, [data-tema="…"] para os demais).
    plugin(({ addBase }) => addBase(tokens.cssDosTemas())),
  ],
};
