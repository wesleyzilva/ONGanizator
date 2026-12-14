// Testes da identidade do produto. Rodar com: npm test
//
// Protegem a regra "o nome do produto mora em um arquivo só": identidade bem formada,
// tema existente, artigo certo e nenhuma tela com o nome escrito à mão.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

import temas from '../../design/temas.json';
import { CARTA_DO_FOUNDER, IDENTIDADES, IDENTIDADE_PADRAO, MARCA, montarMarca, resolverIdentidade, type Identidade } from './brand';

const IDS = Object.keys(IDENTIDADES) as (keyof typeof IDENTIDADES)[];

describe('identidades', () => {
  it('a identidade padrão existe', () => {
    assert.ok(IDS.includes(IDENTIDADE_PADRAO));
  });

  for (const id of IDS) {
    it(`${id}: campos preenchidos e tema existente em design/temas.json`, () => {
      const i: Identidade = IDENTIDADES[id];
      for (const campo of ['nome', 'sigla', 'tema', 'titulo', 'descricao', 'assinatura', 'chamada', 'apresentacao'] as const) {
        assert.ok(i[campo].trim().length > 0, `${id}: "${campo}" vazio`);
        assert.equal(i[campo], i[campo].trim(), `${id}: "${campo}" com espaço sobrando`);
      }
      assert.equal([...i.sigla].length, 1, `${id}: a sigla é uma letra só`);
      assert.ok(['m', 'f'].includes(i.genero));
      assert.ok(Object.keys(temas).includes(i.tema), `${id}: o tema "${i.tema}" não existe em temas.json`);
      assert.ok(i.titulo.includes(i.nome), `${id}: o título da aba deve trazer o nome`);
      assert.ok(i.descricao.length <= 160, `${id}: descrição com mais de 160 caracteres é cortada pelos buscadores`);
      assert.ok(i.chamada.length <= 50, `${id}: a chamada é a frase grande da entrada; com mais de 50 caracteres não cabe em três linhas`);
      assert.ok(i.apresentacao.includes(i.nome), `${id}: a apresentação diz o nome do produto`);
    });
  }
});

describe('apresentação do founder', () => {
  it('tem texto e assinatura', () => {
    assert.ok(CARTA_DO_FOUNDER.paragrafos.length >= 1);
    for (const p of CARTA_DO_FOUNDER.paragrafos) assert.ok(p.trim().length > 0);
    assert.ok(CARTA_DO_FOUNDER.assinatura.trim().length > 0);
    assert.ok(CARTA_DO_FOUNDER.papel.trim().length > 0);
  });

  it('não cita o nome do produto, para valer em qualquer identidade', () => {
    const texto = CARTA_DO_FOUNDER.paragrafos.join(' ');
    for (const id of IDS) assert.ok(!texto.includes(IDENTIDADES[id].nome), `a carta cita "${IDENTIDADES[id].nome}"`);
  });
});

describe('escolha da identidade do build', () => {
  it('sem variável de ambiente vale a padrão', () => {
    assert.equal(resolverIdentidade(undefined), IDENTIDADE_PADRAO);
    assert.equal(resolverIdentidade(''), IDENTIDADE_PADRAO);
    assert.equal(resolverIdentidade('   '), IDENTIDADE_PADRAO);
  });

  it('aceita qualquer identidade cadastrada', () => {
    for (const id of IDS) assert.equal(resolverIdentidade(id), id);
    assert.equal(resolverIdentidade(' grace '), 'grace');
  });

  it('identidade desconhecida derruba o build em vez de publicar a errada', () => {
    assert.throws(() => resolverIdentidade('semente'), /Identidade desconhecida: "semente"\. Use uma destas: atual, sinergia, grace\./);
    assert.throws(() => resolverIdentidade('Grace'), /Identidade desconhecida/);
    assert.throws(() => resolverIdentidade('toString'), /Identidade desconhecida/);
  });

  it('a marca exportada é a da identidade padrão quando nada é pedido', () => {
    assert.equal(MARCA.nome, IDENTIDADES[resolverIdentidade(process.env.NEXT_PUBLIC_IDENTIDADE)].nome);
  });
});

describe('nome com artigo e preposição', () => {
  const base = { sigla: 'X', tema: 'atual', titulo: 't', descricao: 'd', assinatura: 'a', chamada: 'c', apresentacao: 'p' };

  it('nome masculino', () => {
    const m = montarMarca({ ...base, nome: 'ONGanizator', genero: 'm' });
    assert.deepEqual(
      [m.oNome, m.ONome, m.noNome, m.aoNome, m.peloNome, m.doNome],
      ['o ONGanizator', 'O ONGanizator', 'no ONGanizator', 'ao ONGanizator', 'pelo ONGanizator', 'do ONGanizator'],
    );
  });

  it('nome feminino', () => {
    const f = montarMarca({ ...base, nome: 'Grace', genero: 'f' });
    assert.deepEqual(
      [f.oNome, f.ONome, f.noNome, f.aoNome, f.peloNome, f.doNome],
      ['a Grace', 'A Grace', 'na Grace', 'à Grace', 'pela Grace', 'da Grace'],
    );
  });

  it('mantém os campos da identidade', () => {
    const m = montarMarca({ ...base, nome: 'SinergIA', genero: 'f' });
    assert.equal(m.nome, 'SinergIA');
    assert.equal(m.sigla, 'X');
    assert.equal(m.tema, 'atual');
  });
});

describe('o nome do produto só é escrito em brand.ts', () => {
  const RAIZ = join(__dirname, '..');
  const ESTE_ARQUIVO = join('lib', 'brand.ts');

  function arquivos(pasta: string): string[] {
    return readdirSync(pasta).flatMap((nome) => {
      const caminho = join(pasta, nome);
      if (statSync(caminho).isDirectory()) return arquivos(caminho);
      return /\.(ts|tsx|css)$/.test(nome) && !nome.endsWith('.test.ts') ? [caminho] : [];
    });
  }

  it('nenhuma tela, componente ou estilo escreve o nome à mão', () => {
    const nomes = IDS.map((id) => IDENTIDADES[id].nome);
    // "/ONGanizator" é o caminho do site no GitHub Pages (basePath), não o nome na tela
    const padrao = new RegExp(`(?<!/)\\b(${nomes.join('|')})\\b`);
    const achados: string[] = [];

    for (const caminho of arquivos(RAIZ)) {
      const rel = relative(RAIZ, caminho);
      if (rel === ESTE_ARQUIVO) continue;
      readFileSync(caminho, 'utf8')
        .split('\n')
        .forEach((linha, i) => {
          if (padrao.test(linha)) achados.push(`${rel}:${i + 1}: ${linha.trim().slice(0, 100)}`);
        });
    }

    assert.deepEqual(achados, [], `use MARCA (src/lib/brand.ts) no lugar do nome escrito à mão:\n${achados.join('\n')}`);
  });
});
