// Gera as três saídas do roadmap a partir de roadmap/roadmap.json.
//
//   npm run roadmap              grava ROADMAP.md, ROADMAP.en.md e apps/web/public/painel.html
//   npm run roadmap -- --conferir   só confere se as saídas estão em dia (sai com erro se não estiverem)
//
// O teste tests/roadmap.test.ts roda a mesma conferência: mudou o JSON e não gerou, o teste acusa.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { RAIZ, carregarDados, contexto } from './base';
import { gerarMarkdown } from './markdown';
import { gerarPainel } from './painel';

export interface Saida {
  caminho: string;
  conteudo: string;
}

export function saidas(): Saida[] {
  const dados = carregarDados();
  const ctx = contexto();
  return [
    { caminho: 'ROADMAP.md', conteudo: gerarMarkdown(dados, ctx, 'pt') },
    { caminho: 'ROADMAP.en.md', conteudo: gerarMarkdown(dados, ctx, 'en') },
    { caminho: 'apps/web/public/painel.html', conteudo: gerarPainel(dados, ctx) },
  ];
}

/** Saídas que não batem com o que está no disco. */
export function desatualizadas(): string[] {
  return saidas()
    .filter(({ caminho, conteudo }) => {
      const arquivo = join(RAIZ, caminho);
      return !existsSync(arquivo) || readFileSync(arquivo, 'utf8') !== conteudo;
    })
    .map(({ caminho }) => caminho);
}

if (require.main === module) {
  if (process.argv.includes('--conferir')) {
    const fora = desatualizadas();
    if (fora.length) {
      console.error(`Fora de dia: ${fora.join(', ')}. Rode: npm run roadmap`);
      process.exit(1);
    }
    console.log('Roadmap em dia.');
  } else {
    for (const { caminho, conteudo } of saidas()) {
      const arquivo = join(RAIZ, caminho);
      mkdirSync(dirname(arquivo), { recursive: true });
      writeFileSync(arquivo, conteudo);
      console.log(`gravado: ${caminho}`);
    }
  }
}
