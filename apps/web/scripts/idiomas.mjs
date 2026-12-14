// O site sai em dois idiomas, cada um em uma construção: português em out/ e inglês em out/en/.
//
//   node scripts/idiomas.mjs build      constrói os dois (é o "npm run build" e o que o deploy roda)
//   node scripts/idiomas.mjs dev en     abre o site de desenvolvimento em inglês
//
// O idioma chega às telas por NEXT_PUBLIC_IDIOMA (ver src/i18n e next.config.js).

import { execSync } from 'node:child_process';
import { existsSync, renameSync, rmSync } from 'node:fs';

const [comando, idiomaPedido] = process.argv.slice(2);
const rodar = (linha, idioma) => execSync(linha, { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_IDIOMA: idioma } });

if (comando === 'dev') {
  rodar('next dev -p 3000', idiomaPedido ?? 'pt');
} else if (comando === 'build') {
  for (const pasta of ['out', 'out-en']) rmSync(pasta, { recursive: true, force: true });

  console.log('\n=== Site em inglês ===');
  rodar('next build', 'en');
  renameSync('out', 'out-en');

  console.log('\n=== Site em português ===');
  rodar('next build', 'pt');
  if (existsSync('out/en')) throw new Error('O site em português já tem uma página em /en: o inglês não tem onde entrar.');
  renameSync('out-en', 'out/en');

  console.log('\nPronto: out/ em português e out/en/ em inglês.');
} else {
  console.error('Use: node scripts/idiomas.mjs build | dev [pt|en]');
  process.exit(1);
}
