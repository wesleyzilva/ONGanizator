// Testes da squad. Rodar com: npm test
//
// Os papéis da squad são fichas em squad/. O roadmap, o AGENTS.md e as fichas têm de falar
// dos mesmos papéis: ficha sem papel, papel sem ficha e ficha incompleta quebram aqui.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { RAIZ, carregarDados } from '../roadmap/base';

const SQUAD = join(RAIZ, 'squad');
const SECOES_DO_PAPEL = ['Missão', 'Cuida de', 'Recebe', 'Entrega', 'Porta de saída', 'Não faz', 'Perguntas que sempre faz'];

const dados = carregarDados();
const papeis = (dados.squad.papeis as { id: string }[]).map((papel) => papel.id);
const skills = (dados.squad.skills as { id: string }[]).map((skill) => skill.id);

function cabecalho(texto: string): Record<string, string> {
  const bloco = /^---\n([\s\S]*?)\n---\n/.exec(texto);
  assert.ok(bloco, 'falta o cabeçalho com name e description');
  return Object.fromEntries(
    bloco[1].split('\n').map((linha) => {
      const corte = linha.indexOf(':');
      return [linha.slice(0, corte).trim(), linha.slice(corte + 1).trim()];
    }),
  );
}

describe('squad', () => {
  it('são cinco papéis: arquiteto, dev, qa, sre e dados', () => {
    assert.deepEqual([...papeis].sort(), ['arquiteto', 'dados', 'dev', 'qa', 'sre']);
  });

  it('todo papel do roadmap tem ficha, e toda ficha é de um papel do roadmap', () => {
    const fichas = readdirSync(SQUAD)
      .filter((nome) => nome.endsWith('.md') && nome !== 'README.md')
      .map((nome) => nome.replace(/\.md$/, ''));
    assert.deepEqual(fichas.sort(), [...papeis].sort());
  });

  for (const id of papeis) {
    it(`a ficha de ${id} tem cabeçalho e todas as seções`, () => {
      const texto = readFileSync(join(SQUAD, `${id}.md`), 'utf8');
      const dadosDoCabecalho = cabecalho(texto);
      assert.equal(dadosDoCabecalho.name, id);
      assert.ok((dadosDoCabecalho.description ?? '').length > 40, 'description curta demais para dizer quando usar');
      for (const secao of SECOES_DO_PAPEL) assert.ok(texto.includes(`\n## ${secao}\n`), `falta a seção "${secao}"`);
    });
  }

  it('toda skill do roadmap tem ficha, e toda ficha de skill está no roadmap', () => {
    const fichas = readdirSync(join(SQUAD, 'skills'))
      .filter((nome) => nome.endsWith('.md'))
      .map((nome) => nome.replace(/\.md$/, ''));
    assert.deepEqual(fichas.sort(), [...skills].sort());
    for (const id of skills) assert.equal(cabecalho(readFileSync(join(SQUAD, 'skills', `${id}.md`), 'utf8')).name, id);
  });

  it('o guia da squad e o AGENTS.md apontam para as fichas', () => {
    const guia = readFileSync(join(SQUAD, 'README.md'), 'utf8');
    for (const id of papeis) assert.ok(guia.includes(`](${id}.md)`), `squad/README.md não cita ${id}`);
    for (const id of skills) assert.ok(guia.includes(`](skills/${id}.md)`), `squad/README.md não cita a skill ${id}`);
    assert.ok(readFileSync(join(RAIZ, 'AGENTS.md'), 'utf8').includes('squad/README.md'), 'AGENTS.md não aponta para a squad');
  });

  it('as fichas só citam arquivo que existe', () => {
    const faltando: string[] = [];
    for (const arquivo of [...papeis.map((id) => `${id}.md`), ...skills.map((id) => join('skills', `${id}.md`)), 'README.md']) {
      const texto = readFileSync(join(SQUAD, arquivo), 'utf8');
      for (const [, caminho] of texto.matchAll(/`((?:apps|packages|productBacklog|roadmap|tests|squad|\.github)\/[^`*<>]+?)`/g)) {
        if (!existsSync(join(RAIZ, caminho))) faltando.push(`${arquivo}: ${caminho}`);
      }
      for (const [, caminho] of texto.matchAll(/`([A-Z][\w-]+\.md)`/g)) {
        if (!existsSync(join(RAIZ, caminho))) faltando.push(`${arquivo}: ${caminho}`);
      }
    }
    assert.deepEqual(faltando, []);
  });
});
