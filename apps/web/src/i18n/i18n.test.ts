// Testes dos idiomas das telas. Rodar com: npm test
//
// O texto de tela é escrito em português dentro de t(), e o inglês mora em en.json.
// Estes testes acusam: texto de tela fora de t(), tradução que falta, tradução sem uso,
// marcador {0} que não bate e formato de data preso ao português.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

import { CARTA_DO_FOUNDER, IDENTIDADES, cartaDoFounder, montarMarca } from '../lib/brand';
import { DICIONARIO, enderecoNoIdioma, resolverIdioma, traduzir, traduzirDados } from './index';

const SRC = join(__dirname, '..');

/**
 * O que ainda falta. Os números só caem: traduziu, baixe o teto no mesmo commit.
 * Subiu? O texto novo entrou sem tradução: acrescente a entrada em en.json.
 */
const TETO = {
  /** Textos de tela (em t() ou nos dados de exemplo) ainda sem inglês em en.json. */
  semTraducao: 1754,
  /** Chamadas de t() com chave que não é texto fixo: o teste não consegue conferir a tradução. */
  chaveDinamica: 1,
};

// Nos dados de exemplo, o que está sob estas propriedades não é texto de tela: é chave técnica ou nome próprio.
const PROPS_FORA = new Set([
  'className', 'class', 'href', 'to', 'path', 'rota', 'src', 'icon', 'Icon', 'id', 'key', 'type', 'cor', 'color', 'bg',
  'variant', 'variante', 'tom', 'slug', 'email', 'url', 'link', 'cnpj', 'telefone', 'cep', 'uf', 'data', 'date', 'tema',
  'deducaoTipo', 'deducaoBase',
  'nome', 'financiador', 'cidade', 'organizacaoNome', 'projeto', 'ong', 'razaoSocial', 'nomeFantasia',
  'empresaPatrocinadora', 'autor', 'nf', 'ref', 'lei', 'sigla', 'prazo', 'periodo',
]);
const TAGS_SEM_TEXTO = new Set(['code', 'pre', 'style', 'script', 'kbd', 'samp']);
const temPalavra = (s: string) => /[A-Za-zÀ-ÿ]{2,}/.test(s) || ['e', 'a', 'o', 'é', 'à'].includes(s.trim().toLowerCase());

/** Texto de tela, e não chave, classe, caminho ou identificador. */
function pareceTexto(s: string): boolean {
  const texto = s.trim();
  if (!temPalavra(texto)) return false;
  if (/^[a-z0-9_\-./:#@%?=&+]+$/.test(texto)) return false;
  if (/^[A-Z0-9_]+$/.test(texto) && texto.length > 4 && texto.includes('_')) return false;
  if (/^(https?:|mailto:|tel:|\/|#|\.\/|@\/)/.test(texto)) return false;
  if (/[À-ÿ]/.test(texto)) return true;
  if (/\s/.test(texto)) return /^[A-ZÀ-Ý]/.test(texto) || /[.!?]$/.test(texto);
  return /^[A-ZÀ-Ý][a-zà-ÿ]+/.test(texto);
}

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return nome === 'i18n' ? [] : arquivos(caminho);
    return /\.(ts|tsx)$/.test(nome) && !nome.endsWith('.test.ts') ? [caminho] : [];
  });
}

interface Varredura {
  /** Chaves fixas de t() e textos dos dados de exemplo. */
  chaves: Set<string>;
  /** Todo texto fixo do código, para saber se uma entrada do dicionário ainda tem uso. */
  literais: Set<string>;
  dinamicas: string[];
  textoSolto: string[];
  localeFixo: string[];
}

function varrer(): Varredura {
  const v: Varredura = { chaves: new Set(), literais: new Set(), dinamicas: [], textoSolto: [], localeFixo: [] };
  for (const arquivo of arquivos(SRC)) {
    const rel = relative(SRC, arquivo);
    const fonte = ts.createSourceFile(arquivo, readFileSync(arquivo, 'utf8'), ts.ScriptTarget.Latest, true, arquivo.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const ehTexto = (no: ts.Node): no is ts.StringLiteral | ts.NoSubstitutionTemplateLiteral => ts.isStringLiteral(no) || ts.isNoSubstitutionTemplateLiteral(no);

    const colherDados = (no: ts.Node): void => {
      if (ehTexto(no) && pareceTexto(no.text)) {
        if (ts.isPropertyAssignment(no.parent) && no.parent.name === no) return;
        let prop: string | null = null;
        for (let p: ts.Node = no.parent; p; p = p.parent) {
          if (ts.isPropertyAssignment(p)) {
            prop = p.name.getText().replace(/^['"]|['"]$/g, '');
            break;
          }
        }
        if (!prop || !PROPS_FORA.has(prop)) v.chaves.add(no.text);
      }
      ts.forEachChild(no, colherDados);
    };

    const visitar = (no: ts.Node): void => {
      if (ehTexto(no)) {
        v.literais.add(no.text);
        if (no.text === 'pt-BR') v.localeFixo.push(rel);
      }
      if (ts.isCallExpression(no) && ts.isIdentifier(no.expression)) {
        const nome = no.expression.text;
        if (nome === 't' || nome === 'tr') {
          const [primeiro] = no.arguments;
          if (primeiro && ehTexto(primeiro)) v.chaves.add(primeiro.text);
          else if (primeiro) v.dinamicas.push(`${rel}: ${no.getText().slice(0, 50)}`);
        } else if (nome === 'dados') {
          no.arguments.forEach(colherDados);
        }
      }
      if (ts.isJsxText(no) && temPalavra(no.text)) {
        let tag = '';
        for (let p: ts.Node = no.parent; p; p = p.parent) {
          if (ts.isJsxElement(p)) {
            tag = p.openingElement.tagName.getText();
            break;
          }
        }
        if (!TAGS_SEM_TEXTO.has(tag)) v.textoSolto.push(`${rel}: ${no.text.trim().slice(0, 50)}`);
      }
      ts.forEachChild(no, visitar);
    };
    visitar(fonte);
  }
  return v;
}

const marcadores = (texto: string) => [...texto.matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort().join(',');

describe('idiomas das telas', () => {
  const v = varrer();
  const semTraducao = [...v.chaves].filter((chave) => !(chave in DICIONARIO)).sort();

  it('t() devolve o português no site em português e o inglês no site em inglês', () => {
    const [chave, ingles] = Object.entries(DICIONARIO)[0] ?? ['Salvar', 'Salvar'];
    assert.equal(traduzir(chave, 'pt'), chave);
    assert.equal(traduzir(chave, 'en'), ingles);
    assert.equal(traduzir('texto que não está no dicionário', 'en'), 'texto que não está no dicionário');
    assert.equal(traduzir('{0} de {1}', 'pt', [3, 10]), '3 de 10');
  });

  it('os dados de exemplo são traduzidos sem tocar em chave, número e lista', () => {
    const [chave, ingles] = Object.entries(DICIONARIO)[0] ?? ['a', 'a'];
    const dado = { id: 'p1', valor: 10, itens: [chave, 'sem tradução'], dentro: { [chave]: chave } };
    assert.deepEqual(traduzirDados(dado, 'pt'), dado);
    assert.deepEqual(traduzirDados(dado, 'en'), { id: 'p1', valor: 10, itens: [ingles, 'sem tradução'], dentro: { [chave]: ingles } });
  });

  it('idioma desconhecido na construção é erro, e sem idioma vale o português', () => {
    assert.equal(resolverIdioma(undefined), 'pt');
    assert.equal(resolverIdioma('en'), 'en');
    assert.throws(() => resolverIdioma('es'), /não existe/);
  });

  it('a troca de idioma leva à mesma página no outro site', () => {
    assert.equal(enderecoNoIdioma('/projetos', 'en', '/ONGanizator'), '/ONGanizator/en/projetos');
    assert.equal(enderecoNoIdioma('/projetos', 'pt', '/ONGanizator'), '/ONGanizator/projetos');
    assert.equal(enderecoNoIdioma('/', 'en', '/ONGanizator'), '/ONGanizator/en/');
  });

  it('nenhum texto de tela fica fora de t()', () => {
    assert.deepEqual(v.textoSolto, [], 'ponha o texto dentro de {t("...")}');
  });

  it(`textos sem tradução: ${semTraducao.length} (teto ${TETO.semTraducao})`, () => {
    assert.equal(
      semTraducao.length,
      TETO.semTraducao,
      semTraducao.length > TETO.semTraducao
        ? `faltam em en.json:\n${semTraducao.slice(0, 20).join('\n')}`
        : 'a tradução avançou: baixe TETO.semTraducao para o número novo',
    );
  });

  it(`chamadas de t() com chave que não é texto fixo: ${v.dinamicas.length} (teto ${TETO.chaveDinamica})`, () => {
    assert.equal(v.dinamicas.length, TETO.chaveDinamica, v.dinamicas.join('\n'));
  });

  it('toda entrada de en.json tem uso no código', () => {
    const semUso = Object.keys(DICIONARIO).filter((chave) => !v.chaves.has(chave) && !v.literais.has(chave));
    assert.deepEqual(semUso, [], 'entradas de en.json sem texto correspondente no código');
  });

  it('os marcadores {0}, {1}... da tradução são os mesmos do português', () => {
    const errados = Object.entries(DICIONARIO).filter(([pt, en]) => marcadores(pt) !== marcadores(en) || !en.trim());
    assert.deepEqual(errados, []);
  });

  it('datas, números e moeda usam LOCALE, não um idioma fixo', () => {
    assert.deepEqual(v.localeFixo, [], "troque 'pt-BR' por LOCALE (src/i18n)");
  });

  it('toda identidade e a apresentação do founder têm os textos em inglês', () => {
    for (const [id, identidade] of Object.entries(IDENTIDADES)) {
      for (const campo of ['titulo', 'descricao', 'assinatura', 'chamada', 'apresentacao'] as const) {
        assert.ok(identidade.en[campo].trim(), `${id}.en.${campo}`);
        assert.notEqual(identidade.en[campo], identidade[campo], `${id}.en.${campo} está igual ao português`);
      }
      const marca = montarMarca(identidade, 'en');
      assert.equal(marca.chamada, identidade.en.chamada);
      assert.equal(marca.aoNome, identidade.nome, 'em inglês as formas com artigo são só o nome');
    }
    assert.equal(cartaDoFounder('en').paragrafos.length, CARTA_DO_FOUNDER.paragrafos.length);
    assert.equal(cartaDoFounder('pt').paragrafos[0], CARTA_DO_FOUNDER.paragrafos[0]);
  });
});
