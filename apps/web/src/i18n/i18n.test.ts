// Testes dos idiomas das telas. Rodar com: npm test
//
// O texto de tela é escrito em português dentro de t(), e o inglês mora em en.json.
// Estes testes acusam: texto de tela fora de t(), tradução que falta, tradução sem uso,
// marcador {0} que não bate, formato de data preso ao português, chave técnica traduzida
// por engano e texto da regra de negócio que chega à tela sem tradução.
//
// O que é igual nos dois idiomas (nome de pessoa, de organização, de cidade, de lei e de produto,
// sigla, palavra que o inglês também usa) fica em iguais.json. É uma lista, texto por texto,
// e não uma regra por propriedade: assim ninguém deixa de traduzir um texto por engano.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

import { calcularScoreMatch } from '@onganizator/shared';
import temas from '../../design/temas.json';
import { CARTA_DO_FOUNDER, IDENTIDADES, cartaDoFounder, montarMarca } from '../lib/brand';
import { INVESTORS, ORGS, PROJECTS } from '../lib/mockData';
import { reconheceRotuloDoMatch } from '../lib/rotulos';
import { DICIONARIO, PROPS_DE_TEXTO, caminhoSemRaiz, enderecoNoIdioma, resolverIdioma, traduzir, traduzirDados } from './index';
import iguais from './iguais.json';

const SRC = join(__dirname, '..');

/**
 * O que ainda falta. Os números só caem: traduziu, baixe o teto no mesmo commit.
 * Subiu? O texto novo entrou sem tradução: acrescente a entrada em en.json.
 */
const TETO = {
  /** Textos de tela (em t() ou nos dados de exemplo) ainda sem inglês em en.json. */
  semTraducao: 0,
  /** Chamadas de t() com chave que não é texto fixo: o teste não consegue conferir a tradução. */
  chaveDinamica: 0,
};

/** O que é igual nos dois idiomas: não se traduz e não precisa de entrada em en.json. */
const IGUAIS = new Set<string>(iguais);

// O que está sob estas propriedades e atributos é técnico: classe, endereço, código, identificador.
const PROPS_FORA = new Set([
  'className', 'class', 'href', 'to', 'path', 'rota', 'src', 'icon', 'Icon', 'id', 'key', 'type', 'cor', 'color', 'bg',
  'variant', 'variante', 'tom', 'slug', 'email', 'url', 'link', 'cnpj', 'telefone', 'cep', 'uf', 'data', 'date', 'tema',
  'deducaoTipo', 'deducaoBase', 'nf', 'ref', 'currency', 'name', 'value', 'defaultValue', 'htmlFor', 'role', 'target',
  'rel', 'lang', 'style', 'viewBox', 'fill', 'stroke', 'd', 'autoComplete', 'inputMode', 'pattern', 'accept', 'espaco',
  'largura', 'tamanho', 'token', 'passos', 'avatarBg', 'cardClass', 'cls', 'bar', 'c', 'status', 'severidade',
]);
/** Onde um texto solto é argumento de função que não mostra nada: comparação, busca, armazenamento. */
const CHAMADAS_SEM_TELA = /(^|\.)(push|replace|includes|startsWith|endsWith|getItem|setItem|removeItem|split|join|localeCompare|indexOf|match|test|has|get|set|addEventListener|removeEventListener|toLocaleString|toLocaleDateString|toLocaleTimeString|NumberFormat|DateTimeFormat|Error)$/;
const TAGS_SEM_TEXTO = new Set(['code', 'pre', 'style', 'script', 'kbd', 'samp']);
const temPalavra = (s: string) => /[A-Za-zÀ-ÿ]{2,}/.test(s) || ['e', 'a', 'o', 'é', 'à'].includes(s.trim().toLowerCase());

/** Texto de tela, e não chave, classe, caminho ou identificador. Emoji e marca no começo não contam. */
function pareceTexto(s: string): boolean {
  if (/^\s*(https?:|mailto:|tel:|\/|#|\.\/|@\/)/.test(s)) return false;
  const texto = s.trim().replace(/^[^\p{L}\p{N}]+/u, '').trim();
  if (!temPalavra(texto)) return false;
  if (/^[a-z0-9_\-./:#@%?=&+[\]]+$/.test(texto)) return false;
  if (/^[\w.+-]+@[\w.-]+$/.test(texto)) return false;
  if (/^[A-Z0-9_]+$/.test(texto) && texto.length > 4 && texto.includes('_')) return false;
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
  /** Texto de tela em literal que não passa por t() nem por dados(). */
  semT: string[];
  /** Todo texto fixo do código, para saber se uma entrada do dicionário ainda tem uso. */
  literais: Set<string>;
  dinamicas: string[];
  textoSolto: string[];
  localeFixo: string[];
}

function varrer(): Varredura {
  const v: Varredura = { chaves: new Set(), semT: [], literais: new Set(), dinamicas: [], textoSolto: [], localeFixo: [] };
  for (const arquivo of arquivos(SRC)) {
    const rel = relative(SRC, arquivo);
    const fonte = ts.createSourceFile(arquivo, readFileSync(arquivo, 'utf8'), ts.ScriptTarget.Latest, true, arquivo.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const ehTexto = (no: ts.Node): no is ts.StringLiteral | ts.NoSubstitutionTemplateLiteral => ts.isStringLiteral(no) || ts.isNoSubstitutionTemplateLiteral(no);

    /** A propriedade ou o atributo mais próximo que guarda este texto. */
    const propDe = (no: ts.Node): string | null => {
      for (let p: ts.Node = no.parent; p; p = p.parent) {
        if (ts.isPropertyAssignment(p)) return p.name.getText().replace(/^['"]|['"]$/g, '');
        if (ts.isJsxAttribute(p)) return p.name.getText();
        if (ts.isVariableDeclaration(p) || ts.isFunctionLike(p)) return null;
      }
      return null;
    };
    const ehChaveDeObjeto = (no: ts.Node) => ts.isPropertyAssignment(no.parent) && no.parent.name === no;

    const colherDados = (no: ts.Node): void => {
      if (ehTexto(no) && !ehChaveDeObjeto(no)) {
        const prop = propDe(no);
        const naTela = pareceTexto(no.text) || (prop !== null && PROPS_DE_TEXTO.has(prop) && /\p{L}{2,}/u.test(no.text));
        if (naTela && !(prop && PROPS_FORA.has(prop))) v.chaves.add(no.text);
      }
      ts.forEachChild(no, colherDados);
    };

    /** Literal que não vai para a tela: chave, comparação, tipo, argumento de busca. */
    const ehTecnico = (no: ts.Node): boolean => {
      const pai = no.parent;
      if (ehChaveDeObjeto(no) || ts.isExpressionStatement(pai) || ts.isCaseClause(pai) || ts.isElementAccessExpression(pai)) return true;
      if (ts.isImportDeclaration(pai) || ts.isExportDeclaration(pai) || ts.isLiteralTypeNode(pai)) return true;
      if (ts.isBinaryExpression(pai) && /^[!=]==?$/.test(pai.operatorToken.getText())) return true;
      if (ts.isCallExpression(pai) && CHAMADAS_SEM_TELA.test(pai.expression.getText())) return true;
      if (ts.isNewExpression(pai) && CHAMADAS_SEM_TELA.test(pai.expression.getText())) return true;
      const prop = propDe(no);
      return prop !== null && PROPS_FORA.has(prop);
    };

    const visitar = (no: ts.Node, coberto = false): void => {
      let aqui = coberto;
      if (ehTexto(no)) {
        v.literais.add(no.text);
        if (no.text === 'pt-BR') v.localeFixo.push(rel);
        if (!coberto && rel !== 'lib/brand.ts' && pareceTexto(no.text) && !ehTecnico(no) && !IGUAIS.has(no.text)) {
          v.semT.push(`${rel}: ${no.text.slice(0, 60)}`);
        }
      }
      if (ts.isCallExpression(no) && ts.isIdentifier(no.expression)) {
        const nome = no.expression.text;
        if (nome === 't' || nome === 'tr') {
          aqui = true;
          const [primeiro] = no.arguments;
          if (primeiro && ehTexto(primeiro)) v.chaves.add(primeiro.text);
          else if (primeiro) v.dinamicas.push(`${rel}: ${no.getText().slice(0, 50)}`);
        } else if (nome === 'dados') {
          aqui = true;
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
      ts.forEachChild(no, (filho) => visitar(filho, aqui));
    };
    visitar(fonte);
  }
  return v;
}

const marcadores = (texto: string) => [...texto.matchAll(/\{(\d+)\}/g)].map((m) => m[1]).sort().join(',');

/** Chave com cara de palavra: 'receita', 'em_andamento'. Código como 'prj-001' ou '30min' não entra. */
const PALAVRA_CHAVE = /^[a-z]{3,}(_[a-z]+)*$/;
/** Propriedades que guardam código ou endereço: aparecem na tela como são, nos dois idiomas. */
const PROPS_DE_CODIGO = new Set(['id', 'projetoId', 'rota', 'token']);
/** Escritas diretas já conferidas: o texto nasce traduzido na própria página. */
const CRUAS_CONFERIDAS = new Set(['app/projetos/[id]/auditoria/page.tsx: {doc.tipo}']);

const lerFonte = (nome: string, texto: string) => ts.createSourceFile(nome, texto, ts.ScriptTarget.Latest, true, nome.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

/** As propriedades que, nesta fonte, guardam chave com cara de palavra. */
function propsComChave(fonte: ts.SourceFile): Set<string> {
  const props = new Set<string>();
  const ehChave = (no: ts.Expression): boolean =>
    ts.isStringLiteral(no) ? PALAVRA_CHAVE.test(no.text) : ts.isArrayLiteralExpression(no) && no.elements.some(ehChave);
  const visitar = (no: ts.Node): void => {
    if (ts.isPropertyAssignment(no) && ehChave(no.initializer)) props.add(no.name.getText().replace(/^['"]|['"]$/g, ''));
    ts.forEachChild(no, visitar);
  };
  visitar(fonte);
  return props;
}

/**
 * Chave técnica escrita direto na tela: `{lancamento.tipo}` ou `{FREQUENCIAS.map((f) => <option>{f}</option>)}`.
 * Em português a chave até parece texto; em inglês ela aparece em português. O caminho é um rótulo de lib/rotulos.ts.
 * Não vê a reserva de um mapa (`MAPA[x.tipo] ?? x.tipo`): ali o mapa é que precisa estar completo.
 */
function chavesCruas(rel: string, fonte: ts.SourceFile, dosDados: Set<string>): string[] {
  const daPagina = propsComChave(fonte);
  const guardaChave = (prop: string) => !PROPS_DE_CODIGO.has(prop) && !PROPS_DE_TEXTO.has(prop) && (dosDados.has(prop) || daPagina.has(prop));
  const ehListaDeChaves = (no: ts.Expression): boolean => ts.isArrayLiteralExpression(no) && no.elements.length > 0 && no.elements.every((e) => ts.isStringLiteral(e) && PALAVRA_CHAVE.test(e.text));
  const listas = new Set<string>();
  const achados: string[] = [];

  /** O que a expressão escreve na tela: a propriedade ou a variável, e não o que passa por função ou mapa. */
  const escreve = (no: ts.Expression, soltas: Set<string>): boolean => {
    if (ts.isParenthesizedExpression(no) || ts.isNonNullExpression(no) || ts.isAsExpression(no)) return escreve(no.expression, soltas);
    if (ts.isPropertyAccessExpression(no)) return guardaChave(no.name.text);
    if (ts.isIdentifier(no)) return soltas.has(no.text);
    if (ts.isTemplateExpression(no)) return no.templateSpans.some((trecho) => escreve(trecho.expression, soltas));
    if (ts.isConditionalExpression(no)) return escreve(no.whenTrue, soltas) || escreve(no.whenFalse, soltas);
    if (ts.isBinaryExpression(no)) {
      const operador = no.operatorToken.kind;
      if (operador === ts.SyntaxKind.PlusToken) return escreve(no.left, soltas) || escreve(no.right, soltas);
      if (operador === ts.SyntaxKind.AmpersandAmpersandToken) return escreve(no.right, soltas);
      if (operador === ts.SyntaxKind.QuestionQuestionToken || operador === ts.SyntaxKind.BarBarToken) return escreve(no.left, soltas);
    }
    return false;
  };

  const visitar = (no: ts.Node, soltas: Set<string>): void => {
    let aqui = soltas;
    if (ts.isVariableDeclaration(no) && ts.isIdentifier(no.name) && no.initializer) {
      let valor = no.initializer;
      while (ts.isAsExpression(valor) || ts.isParenthesizedExpression(valor)) valor = valor.expression;
      if (ehListaDeChaves(valor)) listas.add(no.name.text);
    }
    // lista de chaves ou chaves de um objeto percorridas com .map: o parâmetro é uma chave
    if (ts.isCallExpression(no) && ts.isPropertyAccessExpression(no.expression) && no.expression.name.text === 'map') {
      const alvo = no.expression.expression;
      const [funcao] = no.arguments;
      const parametro = funcao && (ts.isArrowFunction(funcao) || ts.isFunctionExpression(funcao)) ? funcao.parameters[0]?.name : undefined;
      const deObjeto = /^Object\.(keys|entries)\(/.test(alvo.getText());
      const deLista = (ts.isIdentifier(alvo) && listas.has(alvo.text)) || ehListaDeChaves(alvo);
      if (parametro && ts.isIdentifier(parametro) && (deLista || (deObjeto && alvo.getText().startsWith('Object.keys')))) aqui = new Set([...soltas, parametro.text]);
      if (parametro && ts.isArrayBindingPattern(parametro) && deObjeto) {
        const [primeiro] = parametro.elements;
        if (primeiro && ts.isBindingElement(primeiro) && ts.isIdentifier(primeiro.name)) aqui = new Set([...soltas, primeiro.name.text]);
      }
    }
    if (ts.isJsxExpression(no) && no.expression && !ts.isJsxAttribute(no.parent) && escreve(no.expression, aqui)) {
      achados.push(`${rel}: {${no.expression.getText().replace(/\s+/g, ' ').slice(0, 60)}}`);
    }
    ts.forEachChild(no, (filho) => visitar(filho, aqui));
  };
  visitar(fonte, new Set());
  return achados;
}

describe('idiomas das telas', () => {
  const v = varrer();
  const semTraducao = [...v.chaves].filter((chave) => !(chave in DICIONARIO) && !IGUAIS.has(chave)).sort();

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

  it('a troca de idioma está em toda tela: no cabeçalho e em cada página que abre sem ele', () => {
    const ler = (relativo: string) => readFileSync(join(SRC, relativo), 'utf8');
    const semCabecalho = /PUBLIC_PATHS = \[([^\]]+)\]/.exec(ler('components/layout/Shell.tsx'))?.[1].match(/'[^']+'/g)?.map((rota) => rota.slice(1, -1)) ?? [];
    assert.ok(semCabecalho.length > 0, 'não achei PUBLIC_PATHS em Shell.tsx');
    assert.ok(ler('components/layout/Header.tsx').includes('<TrocaDeIdioma'), 'o cabeçalho perdeu a troca de idioma');
    for (const rota of semCabecalho) assert.ok(ler(`app${rota}/page.tsx`).includes('<TrocaDeIdioma'), `${rota} abre sem cabeçalho e não tem a troca de idioma`);
  });

  it('o caminho dentro do app é o mesmo nos dois idiomas, sem a raiz do site', () => {
    assert.equal(caminhoSemRaiz('/ONGanizator/projetos', 'pt', '/ONGanizator'), '/projetos');
    assert.equal(caminhoSemRaiz('/ONGanizator/en/projetos', 'en', '/ONGanizator'), '/projetos');
    assert.equal(caminhoSemRaiz('/ONGanizator/en', 'en', '/ONGanizator'), '/');
    assert.equal(caminhoSemRaiz('/ONGanizator/en/', 'en', '/ONGanizator'), '/');
    assert.equal(caminhoSemRaiz('/ONGanizator', 'pt', '/ONGanizator'), '/');
    assert.equal(caminhoSemRaiz('/projetos', 'pt', ''), '/projetos');
    assert.equal(caminhoSemRaiz('/ONGanizator/entrada', 'en', '/ONGanizator'), '/ONGanizator/entrada', 'só tira a raiz inteira');
  });

  it('nenhuma tela escreve a raiz do site: ela vem de next.config.js', () => {
    const comRaiz = arquivos(SRC).filter((arquivo) => readFileSync(arquivo, 'utf8').includes('/ONGanizator')).map((arquivo) => relative(SRC, arquivo));
    assert.deepEqual(comRaiz, [], 'use caminhoSemRaiz e enderecoNoIdioma (src/i18n): a raiz muda com o idioma');
  });

  it('nenhum texto de tela fica fora de t()', () => {
    assert.deepEqual(v.textoSolto, [], 'ponha o texto dentro de {t("...")}');
    assert.deepEqual(v.semT, [], 'texto de tela em literal: passe por t(), ou ponha em iguais.json se for igual nos dois idiomas');
  });

  it('nenhuma chave técnica dos dados é escrita crua na tela', () => {
    const exemplo = `
      const FREQUENCIAS = ['mensal', 'anual'];
      const LINHAS = [{ tipo: 'receita', nome: 'Aporte' }];
      export default () => (
        <p>
          {FREQUENCIAS.map((f) => <b key={f}>{f}</b>)}
          {LINHAS.map((linha) => <i key={linha.nome}>{linha.tipo} · {linha.nome}</i>)}
          {LINHAS.map((linha) => <u key={linha.nome}>{rotulo(linha.tipo)} {MAPA[linha.tipo] ?? linha.tipo}</u>)}
        </p>
      );`;
    assert.deepEqual(chavesCruas('exemplo.tsx', lerFonte('exemplo.tsx', exemplo), new Set()), ['exemplo.tsx: {f}', 'exemplo.tsx: {linha.tipo}'], 'o teste precisa enxergar os dois casos');

    const dosDados = propsComChave(lerFonte('mockData.ts', readFileSync(join(SRC, 'lib/mockData.ts'), 'utf8')));
    assert.ok(dosDados.has('status') && dosDados.has('tipo'), 'faltam dados de exemplo para o teste');
    const cruas = arquivos(SRC)
      .filter((arquivo) => arquivo.endsWith('.tsx'))
      .flatMap((arquivo) => chavesCruas(relative(SRC, arquivo), lerFonte(arquivo, readFileSync(arquivo, 'utf8')), dosDados));
    assert.deepEqual(cruas.filter((achado) => !CRUAS_CONFERIDAS.has(achado)), [], 'passe a chave por um rótulo de lib/rotulos.ts');
    assert.deepEqual([...CRUAS_CONFERIDAS].filter((conferida) => !cruas.includes(conferida)), [], 'conferida que não existe mais: tire da lista');
  });

  it('chave técnica dos dados não é traduzida, mesmo que a palavra esteja no dicionário', () => {
    for (const chave of ['pendente', 'ativo', 'anual']) assert.ok(chave in DICIONARIO, `${chave}: o teste precisa de uma chave que esteja no dicionário`);
    const dado = { status: 'pendente', tipo: 'anual', projeto: { status: 'ativo' }, unidade: 'pessoas', lista: ['pendente'] };
    assert.deepEqual(traduzirDados(dado, 'en'), { ...dado, unidade: DICIONARIO.pessoas });
  });

  it('todo texto que a regra de match devolve tem tradução em lib/rotulos.ts', () => {
    const semRotulo = new Set<string>();
    for (const investidor of INVESTORS) {
      for (const projeto of PROJECTS) {
        for (const score of [undefined, 0, 62, 100]) {
          const resultado = calcularScoreMatch(investidor, projeto, score);
          for (const item of Object.values(resultado.breakdown)) if (!reconheceRotuloDoMatch(item.label)) semRotulo.add(item.label);
        }
      }
    }
    assert.ok(ORGS.length > 0 && INVESTORS.length > 0 && PROJECTS.length > 0, 'faltam dados de exemplo para o teste');
    assert.deepEqual([...semRotulo], [], 'acrescente o padrão em PADROES_DO_MATCH');
  });

  it('a lista do que é igual nos dois idiomas não guarda texto que saiu do código, nem texto que tem tradução', () => {
    assert.deepEqual([...IGUAIS].filter((texto) => !v.literais.has(texto)), [], 'texto que não aparece mais no código');
    assert.deepEqual([...IGUAIS].filter((texto) => texto in DICIONARIO), [], 'ou é igual nos dois idiomas, ou tem tradução');
    assert.deepEqual(Object.entries(DICIONARIO).filter(([pt, en]) => pt === en).map(([pt]) => pt), [], 'tradução igual ao português vai para iguais.json');
  });

  it('a ideia de cada tema existe em inglês', () => {
    for (const [id, tema] of Object.entries(temas)) {
      assert.ok(tema.ideia_en.trim(), `${id}: falta ideia_en`);
      assert.notEqual(tema.ideia_en, tema.ideia, `${id}: ideia_en está igual ao português`);
    }
  });

  it(`textos sem tradução: ${semTraducao.length} (teto ${TETO.semTraducao})`, () => {
    assert.equal(
      semTraducao.length,
      TETO.semTraducao,
      semTraducao.length > TETO.semTraducao
        ? `faltam em en.json (ou em iguais.json, se o texto for igual nos dois idiomas):\n${semTraducao.slice(0, 80).join("\n")}`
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
