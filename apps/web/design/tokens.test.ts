// Testes dos tokens de design. Rodar com: npm test
//
// Protegem três coisas:
//   1. todo tema tem todos os tokens (um faltando viraria cor ou fonte errada, sem aviso);
//   2. as combinações de cor que as telas usam têm contraste para leitura (WCAG AA);
//   3. toda fonte citada por um tema está instalada e carregada.
//
// Se um teste quebrar, o tema ficou incompleto ou ilegível: corrija temas.json.
// Não ajuste o teste para passar.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import tokens from './tokens.js';

const { temas, TEMA_PADRAO, contraste, hexParaCanais, validarTemas, cssDosTemas, coresTailwind, raiosTailwind, fontesTailwind } = tokens;

type Tema = (typeof temas)[keyof typeof temas];
const IDS = Object.keys(temas) as (keyof typeof temas)[];

/** 'brand.600' -> hex do tema; '#ffffff' -> ele mesmo. */
function cor(tema: Tema, ref: string): string {
  if (ref.startsWith('#')) return ref;
  const [escala, passo] = ref.split('.');
  const hex = (tema.cores as Record<string, Record<string, string>>)[escala]?.[passo];
  assert.ok(hex, `cor inexistente: ${ref}`);
  return hex;
}

describe('estrutura dos temas', () => {
  it('temas.json passa na validação', () => {
    assert.doesNotThrow(() => validarTemas());
  });

  it('existe o tema padrão e pelo menos um outro para comparar', () => {
    assert.ok(IDS.includes(TEMA_PADRAO as keyof typeof temas));
    assert.ok(IDS.length >= 2);
  });

  it('tema sem um token é recusado', () => {
    const copia = structuredClone(temas) as Record<string, any>;
    delete copia.grace.cores.brand['600'];
    assert.throws(() => validarTemas(copia), /faltam tokens: cores\.brand\.600/);
  });

  it('tema com token que o padrão não tem é recusado', () => {
    const copia = structuredClone(temas) as Record<string, any>;
    copia.sinergia.cores.brand['975'] = '#000000';
    assert.throws(() => validarTemas(copia), /cores\.brand\.975/);
  });

  it('cor fora do formato #rrggbb é recusada', () => {
    for (const ruim of ['#fff', 'rgb(0,0,0)', '#16A34A', 'verde', '']) {
      const copia = structuredClone(temas) as Record<string, any>;
      copia.grace.cores.gray['50'] = ruim;
      assert.throws(() => validarTemas(copia), /Cor inválida/, `aceitou "${ruim}"`);
    }
  });

  it('tema sem descrição da ideia é recusado', () => {
    const copia = structuredClone(temas) as Record<string, any>;
    copia.sinergia.ideia = '';
    assert.throws(() => validarTemas(copia), /falta "ideia"/);
  });

  it('nome de tema só com minúsculas, números e hífen', () => {
    const copia = structuredClone(temas) as Record<string, any>;
    copia['Tema Novo'] = copia.grace;
    assert.throws(() => validarTemas(copia), /Nome de tema inválido/);
  });
});

describe('conversão para CSS e Tailwind', () => {
  it('hex vira três canais', () => {
    assert.equal(hexParaCanais('#16a34a'), '22 163 74');
    assert.equal(hexParaCanais('#000000'), '0 0 0');
    assert.equal(hexParaCanais('#ffffff'), '255 255 255');
  });

  it('contraste segue a fórmula da WCAG', () => {
    assert.equal(Math.round(contraste('#000000', '#ffffff')), 21);
    assert.equal(contraste('#777777', '#777777'), 1);
    // a ordem das cores não importa
    assert.equal(contraste('#16a34a', '#ffffff'), contraste('#ffffff', '#16a34a'));
    // valor de referência: o cinza #767676 é o mais claro que passa em 4,5:1 sobre branco
    assert.ok(contraste('#767676', '#ffffff') >= 4.5);
    assert.ok(contraste('#777777', '#ffffff') < 4.5);
  });

  it('o tema padrão vale em :root e os demais só com data-tema', () => {
    const css = cssDosTemas();
    const seletores = Object.keys(css);
    assert.equal(seletores.length, IDS.length);
    assert.ok(seletores.includes(`:root, [data-tema="${TEMA_PADRAO}"]`));
    for (const id of IDS.filter((i) => i !== TEMA_PADRAO)) {
      assert.ok(seletores.includes(`[data-tema="${id}"]`), `falta o seletor do tema ${id}`);
    }
  });

  it('todos os temas definem exatamente as mesmas variáveis', () => {
    const blocos = Object.values(cssDosTemas()).map((vars) => Object.keys(vars).sort());
    for (const bloco of blocos) assert.deepEqual(bloco, blocos[0]);
    assert.ok(blocos[0].includes('--cor-brand-600'));
    assert.ok(blocos[0].includes('--fonte-titulo'));
    assert.ok(blocos[0].includes('--raio-xl'));
  });

  it('as classes do Tailwind apontam para as variáveis, nunca para um valor fixo', () => {
    const cores = coresTailwind();
    assert.equal(cores.brand['600'], 'rgb(var(--cor-brand-600) / <alpha-value>)');
    assert.equal(cores.gray['50'], 'rgb(var(--cor-gray-50) / <alpha-value>)');
    for (const passos of Object.values(cores)) {
      for (const valor of Object.values(passos)) assert.match(valor, /^rgb\(var\(--cor-[a-z]+-\d+\) \/ <alpha-value>\)$/);
    }
    assert.deepEqual(raiosTailwind(), {
      DEFAULT: 'var(--raio-padrao)',
      lg: 'var(--raio-lg)',
      xl: 'var(--raio-xl)',
      '2xl': 'var(--raio-2xl)',
      '3xl': 'var(--raio-3xl)',
    });
    assert.deepEqual(fontesTailwind(), { titulo: ['var(--fonte-titulo)'], texto: ['var(--fonte-texto)'] });
  });
});

describe('o tema "atual" guarda o visual anterior', () => {
  // "atual" é o visual que esteve no ar até a identidade nova ser publicada, em
  // 14/12/2026. Fica congelado para comparar ou voltar: foi o que garantiu que a
  // troca para tokens não alterou o site. Quando sair de temas.json, este bloco sai junto.
  const atual = temas.atual;

  it('verde da marca, cinzas e fonte do sistema', () => {
    assert.equal(atual.cores.brand['600'], '#16a34a');
    assert.equal(atual.cores.brand['700'], '#15803d');
    assert.equal(atual.cores.brand['50'], '#f0fdf4');
    assert.equal(atual.cores.gray['50'], '#f9fafb');
    assert.equal(atual.cores.gray['900'], '#111827');
    assert.equal(atual.cores.slate['800'], '#1e293b');
    assert.equal(atual.fontes.titulo, 'system-ui, -apple-system, sans-serif');
    assert.equal(atual.fontes.texto, 'system-ui, -apple-system, sans-serif');
  });

  it('raios iguais aos do Tailwind', () => {
    assert.deepEqual(atual.raios, { padrao: '0.25rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem' });
  });
});

describe('contraste das combinações que as telas usam (WCAG AA)', () => {
  // frente sobre fundo, com o mínimo exigido: 4,5 para texto comum, 7 para o texto principal.
  const PARES = [
    { uso: 'texto branco no botão principal', frente: '#ffffff', fundo: 'brand.600', minimo: 4.5 },
    { uso: 'texto branco no botão com o mouse em cima', frente: '#ffffff', fundo: 'brand.700', minimo: 4.5 },
    { uso: 'valor ou link na cor da marca sobre cartão branco', frente: 'brand.600', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'item ativo do menu e etiqueta da marca', frente: 'brand.700', fundo: 'brand.50', minimo: 4.5 },
    { uso: 'texto principal sobre o fundo da página', frente: 'gray.900', fundo: 'gray.50', minimo: 7 },
    { uso: 'texto de apoio sobre cartão branco', frente: 'gray.500', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'texto de apoio sobre o fundo da página', frente: 'gray.500', fundo: 'gray.50', minimo: 4.5 },
    { uso: 'legenda sobre cartão branco', frente: 'gray.400', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'texto de apoio (slate) sobre cartão branco', frente: 'slate.500', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'legenda (slate) sobre cartão branco', frente: 'slate.400', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'texto na cor de destaque sobre cartão branco', frente: 'accent.700', fundo: '#ffffff', minimo: 4.5 },
    { uso: 'etiqueta de destaque', frente: 'accent.800', fundo: 'accent.100', minimo: 4.5 },
  ] as const;

  // Combinações que o tema anterior ("atual") não cumpre. Ficam listadas para a dívida
  // não crescer escondida: tema novo não entra aqui, e item corrigido sai da lista.
  const DIVIDA_CONHECIDA: Record<string, string[]> = {
    atual: [
      'texto branco no botão principal',
      'valor ou link na cor da marca sobre cartão branco',
      'legenda sobre cartão branco',
      'legenda (slate) sobre cartão branco',
    ],
  };

  for (const id of IDS) {
    const tema = temas[id];
    const divida = DIVIDA_CONHECIDA[id] ?? [];

    for (const par of PARES) {
      const razao = contraste(cor(tema, par.frente), cor(tema, par.fundo));
      const medida = `${razao.toFixed(2)}:1 (mínimo ${par.minimo}:1)`;

      if (divida.includes(par.uso)) {
        it(`${id}: ${par.uso} — dívida conhecida`, () => {
          assert.ok(razao < par.minimo, `"${par.uso}" já passa (${medida}): tire da lista de dívida`);
        });
      } else {
        it(`${id}: ${par.uso}`, () => {
          assert.ok(razao >= par.minimo, `contraste baixo em "${par.uso}": ${medida}`);
        });
      }
    }
  }

  it('só o tema anterior tem dívida de contraste', () => {
    assert.deepEqual(Object.keys(DIVIDA_CONHECIDA), ['atual']);
    for (const uso of DIVIDA_CONHECIDA.atual) {
      assert.ok(PARES.some((p) => p.uso === uso), `dívida sem combinação correspondente: ${uso}`);
    }
  });
});

describe('fontes dos temas', () => {
  // Nome entre aspas simples em temas.json é fonte da web e precisa estar instalada e
  // carregada. Nome sem aspas (system-ui, Georgia, serif) é fonte do aparelho.
  const pacotes = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')).dependencies as Record<string, string>;
  const carregadas = readFileSync(join(__dirname, '..', 'src', 'app', 'fontes.ts'), 'utf8');

  const familiasWeb = (pilha: string) => [...pilha.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const pacoteDa = (familia: string) =>
    `@fontsource-variable/${familia.replace(/ Variable$/, '').toLowerCase().replaceAll(' ', '-')}`;

  for (const id of IDS) {
    for (const [papel, pilha] of Object.entries(temas[id].fontes)) {
      it(`${id}: a fonte de ${papel} está instalada e carregada, com alternativa do sistema`, () => {
        for (const familia of familiasWeb(pilha)) {
          assert.match(familia, / Variable$/, `"${familia}": use a família variável do pacote @fontsource-variable`);
          const pacote = pacoteDa(familia);
          assert.ok(pacotes[pacote], `"${familia}" precisa do pacote ${pacote} em apps/web/package.json`);
          assert.ok(carregadas.includes(`import '${pacote}';`), `"${familia}" precisa de import '${pacote}' em src/app/fontes.ts`);
        }
        // a última família é genérica: se a fonte não carregar, o texto continua legível
        assert.match(pilha, /(sans-serif|serif)$/, `a pilha "${pilha}" precisa terminar em sans-serif ou serif`);
      });
    }
  }

  it('nenhuma fonte carregada fica sem uso', () => {
    const usadas = new Set(IDS.flatMap((id) => Object.values(temas[id].fontes).flatMap(familiasWeb)).map(pacoteDa));
    const importadas = [...carregadas.matchAll(/^import '([^']+)';$/gm)].map((m) => m[1]);
    assert.ok(importadas.length > 0);
    for (const pacote of importadas) assert.ok(usadas.has(pacote), `${pacote} é carregado mas nenhum tema usa`);
  });
});
