// Rótulos de tela para o que chega como chave técnica ou como texto montado pela regra de negócio.
//
// A regra de negócio continua em português e não sabe de idioma: a tradução acontece aqui, ao aparecer.
// Chave nova nos dados ou texto novo na regra? Acrescente o rótulo aqui. O teste de src/i18n acusa
// rótulo sem tradução e texto da regra de match que nenhum padrão reconhece.

import { t } from '../i18n';

/** 'ODS 6', '6' ou 6 viram "ODS 6" em português e "SDG 6" em inglês. */
export function rotuloDoOds(ods: string | number): string {
  const numero = /^(?:ODS )?(\d+)$/.exec(String(ods).trim());
  return numero ? t('ODS {0}', numero[1]) : String(ods);
}

/** Critérios do match entre financiador e projeto: as chaves de `breakdown`. A tela põe a inicial maiúscula. */
export const CRITERIOS_DO_MATCH: Record<string, string> = {
  ods: t('ods'),
  geografia: t('geografia'),
  ticket: t('ticket'),
  maturidade: t('maturidade'),
  tracao: t('tracao'),
};

/** Dimensões do score de maturidade da organização: as chaves de `dimensoes`. A tela põe a inicial maiúscula. */
export const DIMENSOES_DO_SCORE: Record<string, string> = {
  governanca: t('governanca'),
  financeiro: t('financeiro'),
  impacto: t('impacto'),
  capacidadeExecucao: t('capacidade Execucao'),
};

/** Situações que algumas telas mostram como vêm dos dados, em minúsculas. */
const SITUACOES: Record<string, string> = {
  ativo: t('ativo'),
  inativo: t('inativo'),
  rascunho: t('rascunho'),
  pendente: t('pendente'),
  aprovado: t('aprovado'),
  aprovado_para_prospeccao: t('aprovado_para_prospeccao'),
  em_avaliacao: t('em_avaliacao'),
  em_andamento: t('em_andamento'),
  publicado: t('publicado'),
  assinado: t('assinado'),
  vigente: t('vigente'),
  atrasado: t('atrasado'),
  pausado: t('pausado'),
  concluido: t('concluido'),
  encerrado: t('encerrado'),
  resolvido: t('resolvido'),
  'em regularização': t('em regularização'),
  'em monitoramento': t('em monitoramento'),
};

export function rotuloDaSituacao(chave: string): string {
  return SITUACOES[chave] ?? chave;
}

/** De quanto em quanto tempo um indicador é medido. */
const FREQUENCIAS: Record<string, string> = {
  mensal: t('mensal'),
  bimestral: t('bimestral'),
  trimestral: t('trimestral'),
  quadrimestral: t('quadrimestral'),
  semestral: t('semestral'),
  anual: t('anual'),
};

export function rotuloDaFrequencia(chave: string): string {
  return FREQUENCIAS[chave] ?? chave;
}

/** Papel de quem entrou, como fica guardado no acesso. */
const PAPEIS: Record<string, string> = {
  administrador: t('administrador'),
  ong: t('ong'),
  investidor: t('investidor'),
  advogado: t('advogado'),
  contador: t('contador'),
  fundacao: t('fundacao'),
};

export function rotuloDoPapel(chave: string): string {
  return PAPEIS[chave] ?? chave;
}

/** Tipo de evidência. A tela põe a inicial maiúscula. */
const TIPOS_DE_EVIDENCIA: Record<string, string> = {
  foto: t('foto'),
  video: t('video'),
  documento: t('documento'),
};

export function rotuloDoTipoDeEvidencia(chave: string): string {
  return TIPOS_DE_EVIDENCIA[chave] ?? chave;
}

/** Tipo de conteúdo de uma trilha de capacitação. */
const TIPOS_DE_CONTEUDO: Record<string, string> = {
  curso: t('curso'),
  mentoria: t('mentoria'),
  template: t('template'),
};

export function rotuloDoTipoDeConteudo(chave: string): string {
  return TIPOS_DE_CONTEUDO[chave] ?? chave;
}

/** Tipo de lançamento contábil. */
const TIPOS_DE_LANCAMENTO: Record<string, string> = {
  receita: t('receita'),
  despesa: t('despesa'),
  transferencia: t('transferencia'),
};

export function rotuloDoTipoDeLancamento(chave: string): string {
  return TIPOS_DE_LANCAMENTO[chave] ?? chave;
}

/** Selo de maturidade, com a inicial maiúscula. */
const SELOS: Record<string, string> = {
  bronze: t('Bronze'),
  prata: t('Prata'),
  ouro: t('Ouro'),
  diamante: t('Diamante'),
};

export function rotuloDoSelo(chave: string): string {
  return SELOS[chave] ?? chave.charAt(0).toUpperCase() + chave.slice(1);
}

/**
 * Textos que a regra de match devolve prontos, em português (packages/shared/src/regras/match.ts).
 * Cada padrão reconhece um deles e o monta de novo no idioma da tela.
 */
const PADROES_DO_MATCH: readonly [RegExp, (partes: RegExpExecArray) => string][] = [
  [/^(\d+)\/(\d+) ODS em comum$/, (p) => t('{0}/{1} ODS em comum', p[1], p[2])],
  [/^(.+) dentro das regiões alvo$/, (p) => t('{0} dentro das regiões alvo', p[1])],
  [/^Fora das regiões alvo$/, () => t('Fora das regiões alvo')],
  [/^Ticket do projeto dentro do range$/, () => t('Ticket do projeto dentro do range')],
  [/^Score ONG: (\d+)\/100$/, (p) => t('Score ONG: {0}/100', p[1])],
  [/^(\d+)% captado$/, (p) => t('{0}% captado', p[1])],
];

/** Diz se o texto da regra de match tem tradução. É o que o teste usa para acusar texto novo na regra. */
export function reconheceRotuloDoMatch(label: string): boolean {
  return PADROES_DO_MATCH.some(([padrao]) => padrao.test(label));
}

export function rotuloDoMatch(label: string): string {
  for (const [padrao, montar] of PADROES_DO_MATCH) {
    const partes = padrao.exec(label);
    if (partes) return montar(partes);
  }
  return label;
}
