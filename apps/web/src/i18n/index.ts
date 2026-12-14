// Idioma das telas: português ou inglês.
//
// O idioma é escolhido na construção do site, como a identidade: `NEXT_PUBLIC_IDIOMA=en`.
// O português é a fonte. O texto de tela é escrito em português, dentro de t(), e o inglês
// mora em en.json, com o texto em português como chave. Sem tradução, t() devolve o português.
//
// Como usar, e o que os testes cobram, está em Arquitetura-Design.md, seção "Idiomas".

import ingles from './en.json';

export const IDIOMAS = ['pt', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** Valor desconhecido para a construção: melhor quebrar do que publicar no idioma errado. */
export function resolverIdioma(pedido: string | undefined): Idioma {
  if (pedido === undefined || pedido === '') return 'pt';
  if ((IDIOMAS as readonly string[]).includes(pedido)) return pedido as Idioma;
  throw new Error(`NEXT_PUBLIC_IDIOMA="${pedido}" não existe. Use: ${IDIOMAS.join(' ou ')}.`);
}

export const IDIOMA: Idioma = resolverIdioma(process.env.NEXT_PUBLIC_IDIOMA);

/** Para datas, números e moeda: `valor.toLocaleString(LOCALE)`. A moeda continua sendo o real. */
export const LOCALE = IDIOMA === 'en' ? 'en-US' : 'pt-BR';

/** Para o atributo lang da página. */
export const LANG = IDIOMA === 'en' ? 'en' : 'pt-BR';

export const DICIONARIO: Readonly<Record<string, string>> = ingles;

/** Troca {0}, {1}... pelos valores, na ordem. */
function preencher(texto: string, valores: readonly unknown[]): string {
  return texto.replace(/\{(\d+)\}/g, (tudo, i: string) => (Number(i) < valores.length ? String(valores[Number(i)]) : tudo));
}

/** O texto no idioma pedido. É a função pura por trás de t(), para os testes. */
export function traduzir(texto: string, idioma: Idioma, valores: readonly unknown[] = []): string {
  const base = idioma === 'en' ? (DICIONARIO[texto] ?? texto) : texto;
  return valores.length ? preencher(base, valores) : base;
}

/**
 * Texto de tela. `t('Salvar')` ou, com valores, `t('{0} organizações', total)`.
 * A chave é sempre um texto fixo em português: é o que deixa o teste achar o que falta traduzir.
 */
export function t<T extends string>(texto: T): T;
export function t(texto: string, ...valores: unknown[]): string;
export function t(texto: string, ...valores: unknown[]): string {
  return traduzir(texto, IDIOMA, valores);
}

/** O mesmo t(), para o arquivo que já usa o nome "t" para outra coisa. */
export const tr: typeof t = t;

/** Chave técnica: minúsculas sem espaço e sem acento, como 'ativo', 'em_andamento' ou 'prj-001'. */
const CHAVE_TECNICA = /^[a-z0-9_\-./]+$/;

/** Propriedades dos dados de exemplo cujo valor aparece na tela mesmo quando é uma palavra minúscula. */
export const PROPS_DE_TEXTO: ReadonlySet<string> = new Set(['unidade']);

/**
 * Traduz todo texto de um dado (lista ou objeto), sem tocar nas chaves, números e datas.
 * Chave técnica fica como está, mesmo que exista no dicionário: o código compara e procura por ela.
 * Quem mostra uma chave na tela usa um rótulo de lib/rotulos.ts.
 */
export function traduzirDados<T>(valor: T, idioma: Idioma): T {
  if (idioma === 'pt') return valor;
  const visitar = (item: unknown, prop: string | null): unknown => {
    if (typeof item === 'string') {
      const ehTexto = !CHAVE_TECNICA.test(item) || (prop !== null && PROPS_DE_TEXTO.has(prop));
      return ehTexto ? (DICIONARIO[item] ?? item) : item;
    }
    if (Array.isArray(item)) return item.map((v) => visitar(v, prop));
    if (item && typeof item === 'object' && Object.getPrototypeOf(item) === Object.prototype) {
      return Object.fromEntries(Object.entries(item).map(([chave, v]) => [chave, visitar(v, chave)]));
    }
    return item;
  };
  return visitar(valor, null) as T;
}

/** Para os dados de exemplo: `export const PROJETOS = dados([...])`. */
export function dados<T>(valor: T): T {
  return traduzirDados(valor, IDIOMA);
}

const RAIZ_DO_SITE = process.env.NEXT_PUBLIC_RAIZ_DO_SITE ?? '';

/** Raiz do site de um idioma: a do site em português, e a mesma com /en em inglês. */
export function raizDoIdioma(idioma: Idioma = IDIOMA, raiz: string = RAIZ_DO_SITE): string {
  return idioma === 'en' ? `${raiz}/en` : raiz;
}

/** Endereço da mesma página no site do outro idioma. `caminho` vem sem a raiz do site, como em usePathname(). */
export function enderecoNoIdioma(caminho: string, idioma: Idioma, raiz: string = RAIZ_DO_SITE): string {
  return `${raizDoIdioma(idioma, raiz)}${caminho.startsWith('/') ? caminho : `/${caminho}`}`;
}

/**
 * Tira a raiz do site de um endereço do navegador: o que sobra é o caminho dentro do app,
 * o mesmo nos dois idiomas. É por ele que se decide quem pode abrir a página.
 */
export function caminhoSemRaiz(endereco: string, idioma: Idioma = IDIOMA, raiz: string = RAIZ_DO_SITE): string {
  const base = raizDoIdioma(idioma, raiz);
  const dentro = base !== '' && (endereco === base || endereco.startsWith(`${base}/`));
  return (dentro ? endereco.slice(base.length) : endereco) || '/';
}
