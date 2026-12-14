// Regras de maturidade institucional e selos.
//
// Fonte única: as páginas importam daqui e não recalculam.
// Funções puras, sem IA e sem acesso a dados: recebem valores, devolvem o resultado.
// Mudou uma regra? Ajuste o teste ao lado (maturidade.test.ts) no mesmo commit.
//
// O mesmo questionário é pontuado de dois jeitos, um por tela:
//   - /diagnostico: resposta sim/não, percentual por dimensão e média simples das dimensões.
//   - /onboarding:  resposta sim/parcial/não, percentual ponderado sobre todas as perguntas.
// Unificar os dois é decisão de produto; ver Arquitetura-IA-Independencia.md.

import type { MaturityLevel, SeloNivel } from "../index";

/** O que a regra precisa saber de uma pergunta do questionário. */
export interface PerguntaDiagnostico {
  id: string;
  peso: number;
}

/** O que a regra precisa saber de uma dimensão do questionário. */
export interface DimensaoDiagnostico {
  id: string;
  perguntas: readonly PerguntaDiagnostico[];
}

// ── /diagnostico: resposta sim/não ───────────────────────────────────────────

/** Respostas por id de pergunta: true = sim, false = não, ausente = sem resposta. */
export type RespostasSimNao = Record<string, boolean | null | undefined>;

export interface PontuacaoDimensao {
  /** Soma dos pesos das perguntas respondidas com "sim". */
  pts: number;
  /** Soma dos pesos de todas as perguntas da dimensão. */
  max: number;
  /** pts sobre max, de 0 a 100. */
  pct: number;
}

/** Pontuação de uma dimensão no diagnóstico (sim vale o peso; não e sem resposta valem 0). */
export function pontuarDimensaoDiagnostico(
  dimensao: DimensaoDiagnostico,
  respostas: RespostasSimNao,
): PontuacaoDimensao {
  const pts = dimensao.perguntas.reduce(
    (s, p) => s + (respostas[p.id] ? p.peso : 0),
    0,
  );
  const max = dimensao.perguntas.reduce((s, p) => s + p.peso, 0);
  return { pts, max, pct: Math.round((pts / max) * 100) };
}

/**
 * Diagnóstico completo: pontuação de cada dimensão e score total,
 * que é a média simples dos percentuais das dimensões.
 */
export function pontuarDiagnostico<D extends DimensaoDiagnostico>(
  dimensoes: readonly D[],
  respostas: RespostasSimNao,
): {
  porDimensao: Array<PontuacaoDimensao & { dimensao: D }>;
  scoreTotal: number;
} {
  const porDimensao = dimensoes.map((dimensao) => ({
    dimensao,
    ...pontuarDimensaoDiagnostico(dimensao, respostas),
  }));
  const scoreTotal = Math.round(
    porDimensao.reduce((s, d) => s + d.pct, 0) / porDimensao.length,
  );
  return { porDimensao, scoreTotal };
}

/** Score mínimo de cada nível de maturidade. Abaixo do menor, o nível é "iniciante". */
export const LIMIARES_NIVEL = {
  referencia: 80,
  consolidado: 65,
  em_desenvolvimento: 45,
} as const;

/** Nível de maturidade a partir do score total do diagnóstico. */
export function nivelPorScore(score: number): MaturityLevel {
  if (score >= LIMIARES_NIVEL.referencia) return "referencia";
  if (score >= LIMIARES_NIVEL.consolidado) return "consolidado";
  if (score >= LIMIARES_NIVEL.em_desenvolvimento) return "em_desenvolvimento";
  return "iniciante";
}

// ── /onboarding: resposta sim/parcial/não ────────────────────────────────────

export type RespostaGraduada = "sim" | "parcial" | "nao";

/** Respostas por id de pergunta; ausente ou null = sem resposta. */
export type RespostasGraduadas = Record<
  string,
  RespostaGraduada | null | undefined
>;

/** Fração do peso da pergunta que cada resposta vale. */
export const PESO_RESPOSTA: Record<RespostaGraduada, number> = {
  sim: 1,
  parcial: 0.5,
  nao: 0,
};

function percentualPonderado(
  perguntas: readonly PerguntaDiagnostico[],
  respostas: RespostasGraduadas,
): number {
  let totalPeso = 0;
  let pontos = 0;
  for (const p of perguntas) {
    totalPeso += p.peso;
    const r = respostas[p.id];
    if (r) pontos += p.peso * PESO_RESPOSTA[r];
  }
  return totalPeso > 0 ? Math.round((pontos / totalPeso) * 100) : 0;
}

/** Percentual ponderado de uma dimensão no onboarding, de 0 a 100. */
export function pontuarDimensaoOnboarding(
  dimensao: DimensaoDiagnostico,
  respostas: RespostasGraduadas,
): number {
  return percentualPonderado(dimensao.perguntas, respostas);
}

/**
 * Índice geral do onboarding, de 0 a 100: percentual ponderado sobre
 * todas as perguntas de todas as dimensões (não é a média das dimensões).
 */
export function pontuarOnboarding(
  dimensoes: readonly DimensaoDiagnostico[],
  respostas: RespostasGraduadas,
): number {
  return percentualPonderado(
    dimensoes.flatMap((d) => d.perguntas),
    respostas,
  );
}

// ── Selos ────────────────────────────────────────────────────────────────────

/** Índice mínimo do onboarding para cada selo. Abaixo do bronze não há selo. */
export const LIMIARES_SELO: Record<SeloNivel, number> = {
  bronze: 40,
  prata: 65,
  ouro: 85,
};

/** Selo recomendado a partir do índice geral do onboarding. */
export function seloParaScore(score: number): SeloNivel | null {
  if (score >= LIMIARES_SELO.ouro) return "ouro";
  if (score >= LIMIARES_SELO.prata) return "prata";
  if (score >= LIMIARES_SELO.bronze) return "bronze";
  return null;
}
