// Testes dos documentos em dois idiomas. Rodar com: npm test
//
// README e ROADMAP existem em português e em inglês. O que mais acontece com documento
// em dois idiomas é um andar e o outro ficar para trás. Estes testes acusam:
// mudou um, mude o outro no mesmo commit.
//
// O ROADMAP é gerado de roadmap/roadmap.json (tests/roadmap.test.ts confere se está em dia);
// o README é escrito à mão nos dois idiomas.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { MODULOS } from '../apps/web/src/lib/perspective';

const RAIZ = join(__dirname, '..');
const ler = (nome: string) => readFileSync(join(RAIZ, nome), 'utf8');
const secoes = (texto: string) => texto.split('\n').filter((linha) => linha.startsWith('## ')).length;
const linhasDeTabela = (texto: string) => texto.split('\n').filter((linha) => linha.startsWith('| ')).length;

const PARES = [
  { pt: 'README.md', en: 'README.en.md' },
  { pt: 'ROADMAP.md', en: 'ROADMAP.en.md' },
];

function contarPaginas(pasta: string): number {
  return readdirSync(pasta).reduce((total, nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return total + contarPaginas(caminho);
    return total + (nome === 'page.tsx' ? 1 : 0);
  }, 0);
}

describe('documentos em português e em inglês', () => {
  for (const { pt, en } of PARES) {
    it(`${pt} e ${en} têm as mesmas seções e apontam um para o outro`, () => {
      const [textoPt, textoEn] = [ler(pt), ler(en)];
      assert.equal(secoes(textoEn), secoes(textoPt), `${en} tem ${secoes(textoEn)} seções e ${pt} tem ${secoes(textoPt)}`);
      assert.ok(textoPt.slice(0, 400).includes(`](${en})`), `${pt} precisa do link para ${en} no topo`);
      assert.ok(textoEn.slice(0, 400).includes(`](${pt})`), `${en} precisa do link para ${pt} no topo`);
    });
  }

  it('o roadmap tem as mesmas fases, portas e linhas de tabela nos dois idiomas', () => {
    const [pt, en] = [ler('ROADMAP.md'), ler('ROADMAP.en.md')];
    const fases = (pt.match(/^### Fase \d/gm) ?? []).length;
    assert.ok(fases >= 5, 'o roadmap em português perdeu as fases');
    assert.equal((en.match(/^### Phase \d/gm) ?? []).length, fases);
    assert.equal((pt.match(/^\*\*Porta \(/gm) ?? []).length, fases);
    assert.equal((en.match(/^\*\*Gate \(/gm) ?? []).length, fases);
    assert.equal(linhasDeTabela(en), linhasDeTabela(pt));
  });

  it('os números do README batem com o código, nos dois idiomas', () => {
    const paginas = contarPaginas(join(RAIZ, 'apps', 'web', 'src', 'app'));
    const modulos = MODULOS.length;
    const perfis = new Set(MODULOS.flatMap((m) => m.perfis)).size;
    const [pt, en] = [ler('README.md'), ler('README.en.md')];
    assert.ok(pt.includes(`${paginas} páginas, ${modulos} funções no menu e ${perfis} perfis`), `README.md: o código tem ${paginas} páginas, ${modulos} funções e ${perfis} perfis`);
    assert.ok(en.includes(`${paginas} pages, ${modulos} features in the menu and ${perfis} user profiles`), `README.en.md: o código tem ${paginas} páginas, ${modulos} funções e ${perfis} perfis`);
  });
});
