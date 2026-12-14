// Catraca dos blocos. Rodar com: npm test
//
// As páginas estão migrando do que foi escrito à mão (cada uma com a sua margem, o seu
// botão, o seu emoji) para os blocos de components/ui. Estes números só podem cair.
//
//   - Subiu: alguém escreveu à mão o que já existe como bloco. Use o bloco.
//   - Caiu: ótimo. Baixe o teto para o número novo, no mesmo commit.
//
// Assim a dívida aparece, não cresce escondida e não depende da memória de ninguém.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

const SRC = join(__dirname, '..', '..');
const APP = join(SRC, 'app');

/** Telas sem menu (a entrada e o cadastro) têm desenho próprio e não usam a moldura. */
const TELAS_SEM_MOLDURA = ['login', 'registro'];

const TETO = {
  /** Páginas com menu que ainda montam margem e título à mão, sem <Pagina>. */
  paginasSemMoldura: 30,
  /** Vezes em que a cor do botão principal (bg-brand-600) é escrita numa página, em vez de <Botao>. */
  corDoBotaoEscritaAMao: 47,
  /** Emojis e símbolos usados como ícone nas telas e nos dados de exemplo. */
  emojisComoIcone: 436,
};

function arquivos(pasta: string, filtro: (nome: string) => boolean): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return arquivos(caminho, filtro);
    return filtro(nome) ? [caminho] : [];
  });
}

const ehTela = (nome: string) => /\.tsx?$/.test(nome) && !nome.endsWith('.test.ts');
const ler = (caminho: string) => readFileSync(caminho, 'utf8');
const contar = (texto: string, padrao: RegExp) => (texto.match(padrao) ?? []).length;

function paginasSemMoldura(): string[] {
  return arquivos(APP, (nome) => nome === 'page.tsx')
    .map((pagina) => dirname(pagina))
    .filter((pasta) => !TELAS_SEM_MOLDURA.includes(relative(APP, pasta).split(sep)[0]))
    // a moldura pode estar na página ou num componente da mesma pasta (formulários client)
    .filter((pasta) => !readdirSync(pasta).some((nome) => nome.endsWith('.tsx') && ler(join(pasta, nome)).includes('<Pagina')))
    .map((pasta) => '/' + relative(APP, pasta).split(sep).join('/'))
    .sort();
}

const EMOJI = /[\u{1F300}-\u{1FAFF}☀-➿⬀-⯿←-⇿⌀-⏿]️?/gu;

const medidas = {
  paginasSemMoldura: paginasSemMoldura().length,
  corDoBotaoEscritaAMao: arquivos(APP, ehTela).reduce((soma, a) => soma + contar(ler(a), /\bbg-brand-600\b/g), 0),
  emojisComoIcone: arquivos(SRC, ehTela).reduce((soma, a) => soma + contar(ler(a), EMOJI), 0),
};

describe('catraca: o que é escrito à mão só pode diminuir', () => {
  for (const [nome, teto] of Object.entries(TETO) as [keyof typeof TETO, number][]) {
    it(`${nome}: ${medidas[nome]} (teto ${teto})`, () => {
      assert.ok(
        medidas[nome] <= teto,
        `${nome} subiu de ${teto} para ${medidas[nome]}. Use os blocos de components/ui em vez de escrever à mão.`,
      );
      assert.ok(
        medidas[nome] >= teto,
        `${nome} caiu de ${teto} para ${medidas[nome]}. Baixe o teto em blocos.test.ts para ${medidas[nome]}.`,
      );
    });
  }

  it('as telas sem moldura continuam sendo só a entrada e o cadastro', () => {
    assert.deepEqual(TELAS_SEM_MOLDURA, ['login', 'registro']);
  });
});

describe('blocos', () => {
  const UI = join(SRC, 'components', 'ui');

  it('os blocos básicos existem', () => {
    const nomes = readdirSync(UI);
    for (const bloco of ['Pagina.tsx', 'Cartao.tsx', 'Botao.tsx', 'Etiqueta.tsx', 'KpiCard.tsx', 'StatusBadge.tsx', 'MarcaSimbolo.tsx']) {
      assert.ok(nomes.includes(bloco), `falta o bloco ${bloco}`);
    }
  });

  it('bloco não leva cor fixa nem nome de fonte: só classes do tema', () => {
    for (const nome of ['Pagina.tsx', 'Cartao.tsx', 'Botao.tsx', 'Etiqueta.tsx', 'MarcaSimbolo.tsx', 'KpiCard.tsx']) {
      const fonte = ler(join(UI, nome));
      assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(fonte), `${nome} tem cor em hexadecimal`);
      assert.ok(!/style=\{\{/.test(fonte), `${nome} tem estilo escrito à mão`);
      const fixas = fonte.match(/\b(?:bg|text|border)-(?:green|red|blue|yellow|amber|purple|indigo|emerald|cyan|orange|violet|rose|pink|teal)-\d+/g);
      assert.equal(fixas, null, `${nome} usa cor fora do tema: ${fixas?.join(', ')}`);
    }
  });
});
