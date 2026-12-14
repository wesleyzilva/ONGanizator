// Regras de match entre investidor e projeto.
//
// Fonte única: as páginas importam daqui e não recalculam.
// Funções puras, sem IA e sem acesso a dados: recebem valores, devolvem o resultado.
// Mudou uma regra? Ajuste o teste ao lado (match.test.ts) no mesmo commit.
//
// Hoje existem três leituras de "match" no produto, cada uma usada em um lugar:
//   1. projetoElegivel      — filtro sim/não (api.matchInvestidor)
//   2. contarOdsEmComum     — quantidade de ODS em comum (/investidores/[id])
//   3. calcularScoreMatch   — score de 0 a 100 com pesos (/investidores/[id]/match)
// Qual delas é a oficial é decisão de produto; ver Arquitetura-IA-Independencia.md.

/** O que a regra precisa saber do investidor. */
export interface PerfilInvestidor {
  ods: readonly number[];
  ticketMin: number;
  ticketMax: number;
  regioes: readonly string[];
}

/** O que a regra precisa saber do projeto. */
export interface ProjetoParaMatch {
  ods: readonly number[];
  status: string;
  valorMeta: number;
  valorCaptado: number;
  estado: string;
}

// ── 1. Elegibilidade (sim/não) ───────────────────────────────────────────────

/**
 * Projeto elegível para o investidor: está ativo, a meta cabe no ticket,
 * o estado está nas regiões-alvo (ou o investidor não definiu regiões)
 * e há pelo menos um ODS em comum.
 */
export function projetoElegivel(
  inv: PerfilInvestidor,
  projeto: ProjetoParaMatch,
): boolean {
  return (
    projeto.status === "ativo" &&
    projeto.valorMeta >= inv.ticketMin &&
    projeto.valorMeta <= inv.ticketMax &&
    (inv.regioes.includes(projeto.estado) || inv.regioes.length === 0) &&
    projeto.ods.some((o) => inv.ods.includes(o))
  );
}

/** Mantém só os projetos elegíveis, na ordem em que vieram. */
export function filtrarProjetosElegiveis<P extends ProjetoParaMatch>(
  inv: PerfilInvestidor,
  projetos: readonly P[],
): P[] {
  return projetos.filter((p) => projetoElegivel(inv, p));
}

// ── 2. ODS em comum ──────────────────────────────────────────────────────────

/** Quantos ODS do projeto também estão no mandato do investidor. */
export function contarOdsEmComum(
  odsInvestidor: readonly number[],
  odsProjeto: readonly number[],
): number {
  return odsProjeto.filter((o) => odsInvestidor.includes(o)).length;
}

// ── 3. Score de compatibilidade (0 a 100) ────────────────────────────────────

/** Pontuação máxima de cada critério. A soma é 100. */
export const PESOS_MATCH = {
  ods: 40,
  geografia: 20,
  ticket: 20,
  maturidade: 10,
  tracao: 10,
} as const;

export type CriterioMatch = keyof typeof PESOS_MATCH;

/** Pontos de geografia quando o investidor não definiu regiões-alvo. */
export const PONTOS_SEM_REGIAO_ALVO = 10;

/** Pontos de ticket quando a meta do projeto passa do ticket máximo (co-investimento). */
export const PONTOS_TICKET_ACIMA_DO_MAXIMO = 5;

/** Cortes usados para agrupar os projetos na tela de match. */
export const FAIXAS_MATCH = {
  excelente: 70,
  bom: 45,
} as const;

export interface ComponenteScoreMatch {
  score: number;
  max: number;
  label: string;
}

export interface ScoreMatch {
  total: number;
  breakdown: Record<CriterioMatch, ComponenteScoreMatch>;
}

/**
 * Score de compatibilidade entre investidor e projeto.
 *
 * - ODS (40): ODS em comum sobre o maior dos dois conjuntos.
 * - Geografia (20): estado do projeto nas regiões-alvo; 10 se o investidor não definiu regiões.
 * - Ticket (20): máximo quando a meta está no centro do intervalo do investidor,
 *   caindo até 0 nas bordas; 5 se a meta passa do ticket máximo; 0 se fica abaixo do mínimo.
 * - Maturidade (10): score da organização (0 a 100) dividido por 10.
 * - Tração (10): fração da meta já captada.
 *
 * `scoreOrganizacao` é o score de maturidade da ONG dona do projeto;
 * sem ele (organização não encontrada), o critério vale 0.
 */
export function calcularScoreMatch(
  inv: PerfilInvestidor,
  projeto: ProjetoParaMatch,
  scoreOrganizacao?: number | null,
): ScoreMatch {
  // ODS em comum
  const odsMatch = contarOdsEmComum(inv.ods, projeto.ods);
  const odsMax = Math.max(projeto.ods.length, inv.ods.length);
  const odsScore = Math.round((odsMatch / odsMax) * PESOS_MATCH.ods);

  // Geografia
  const naRegiaoAlvo = inv.regioes.includes(projeto.estado);
  const geoScore = naRegiaoAlvo
    ? PESOS_MATCH.geografia
    : inv.regioes.length === 0
      ? PONTOS_SEM_REGIAO_ALVO
      : 0;

  // Ticket
  let ticketScore = 0;
  const gap = projeto.valorMeta - inv.ticketMin;
  const range = inv.ticketMax - inv.ticketMin;
  if (
    projeto.valorMeta >= inv.ticketMin &&
    projeto.valorMeta <= inv.ticketMax
  ) {
    // ideal quando a meta está no centro do intervalo do investidor
    const pctRange =
      range > 0 ? 1 - Math.abs((gap - range / 2) / (range / 2)) : 1;
    ticketScore = Math.round(pctRange * PESOS_MATCH.ticket);
  } else if (projeto.valorMeta > inv.ticketMax) {
    // acima do ticket — pode co-investir
    ticketScore = PONTOS_TICKET_ACIMA_DO_MAXIMO;
  }

  // Maturidade da ONG
  const temOrganizacao = scoreOrganizacao !== undefined && scoreOrganizacao !== null;
  const orgScore = temOrganizacao
    ? Math.round((scoreOrganizacao / 100) * PESOS_MATCH.maturidade)
    : 0;

  // Tração do projeto
  const fracaoCaptada = projeto.valorCaptado / projeto.valorMeta;
  const tracScore = Math.round(fracaoCaptada * PESOS_MATCH.tracao);

  const total = odsScore + geoScore + ticketScore + orgScore + tracScore;

  return {
    total,
    breakdown: {
      ods: {
        score: odsScore,
        max: PESOS_MATCH.ods,
        label: `${odsMatch}/${odsMax} ODS em comum`,
      },
      geografia: {
        score: geoScore,
        max: PESOS_MATCH.geografia,
        label: naRegiaoAlvo
          ? `${projeto.estado} dentro das regiões alvo`
          : "Fora das regiões alvo",
      },
      ticket: {
        score: ticketScore,
        max: PESOS_MATCH.ticket,
        label: "Ticket do projeto dentro do range",
      },
      maturidade: {
        score: orgScore,
        max: PESOS_MATCH.maturidade,
        label: `Score ONG: ${temOrganizacao ? scoreOrganizacao : 0}/100`,
      },
      tracao: {
        score: tracScore,
        max: PESOS_MATCH.tracao,
        label: `${Math.round(fracaoCaptada * 100)}% captado`,
      },
    },
  };
}
