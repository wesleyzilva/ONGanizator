/** @type {import('next').NextConfig} */

// O site sai em dois idiomas, cada um em uma construção: português na raiz e inglês em /en.
// NEXT_PUBLIC_IDIOMA escolhe o idioma da construção (src/i18n); scripts/idiomas.mjs faz as duas.
const RAIZ_DO_SITE = '/ONGanizator';
const idioma = process.env.NEXT_PUBLIC_IDIOMA || 'pt';
if (!['pt', 'en'].includes(idioma)) {
  throw new Error(`NEXT_PUBLIC_IDIOMA="${idioma}" não existe. Use: pt ou en.`);
}
const base = idioma === 'en' ? `${RAIZ_DO_SITE}/en` : RAIZ_DO_SITE;

const nextConfig = {
  output: 'export',
  basePath: base,
  assetPrefix: `${base}/`,
  images: { unoptimized: true },
  transpilePackages: ['@onganizator/shared'],
  env: { NEXT_PUBLIC_RAIZ_DO_SITE: RAIZ_DO_SITE, NEXT_PUBLIC_IDIOMA: idioma },
};

module.exports = nextConfig;
