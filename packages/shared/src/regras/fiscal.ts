// Estimativa de benefício fiscal de uma doação incentivada.
//
// Fonte única: a calculadora de /captacao usa esta função.
// Função pura, sem IA e sem acesso a dados: recebe valores, devolve o resultado.
// Mudou uma regra? Ajuste o teste ao lado (fiscal.test.ts) no mesmo commit.
//
// ATENÇÃO — revisão profissional pendente.
// Alíquotas, bases e limites abaixo reproduzem o que a demo já calculava.
// Nenhum deles foi conferido por contador ou advogado. Antes de usar com dados
// reais, cada mecanismo precisa de fonte legal, data de revisão e revisor
// (ver Arquitetura-IA-Independencia.md). Não altere valor, percentual ou base
// sem essa revisão.

/** A parte do mecanismo legal de que o cálculo precisa. */
export interface RegraDeducao {
  /**
   * Como a doação reduz imposto:
   * - "IR_devido": abate direto do IR devido, até o limite.
   * - "despesa_operacional": entra como despesa dedutível, até o limite.
   * - qualquer outro valor (ex.: "nao_aplicavel"): não gera economia.
   */
  deducaoTipo: string;
  /** Limite, em % da base do mecanismo. */
  deducaoLimite: number;
}

export interface BeneficioFiscalEstimado {
  economiaEstimada: number;
  valorEfetivo: number;
  percentualDesconto: number;
  /** Ausente quando o mecanismo não foi encontrado. */
  limiteDeducao?: number;
  /** Ausente quando o mecanismo não foi encontrado. */
  IR_TOTAL?: number;
}

/** Alíquota aplicada sobre o lucro anual na estimativa. */
export const IR_ALIQUOTA = 0.15;

/** Alíquota adicional sobre a parcela do lucro anual acima de IR_ADICIONAL_FAIXA_ANUAL. */
export const IR_ADICIONAL_ALIQUOTA = 0.1;

/** Lucro anual a partir do qual incide a alíquota adicional. */
export const IR_ADICIONAL_FAIXA_ANUAL = 240000;

/** IR estimado sobre o lucro anual: alíquota base mais adicional sobre o excedente. */
export function estimarIrDevido(lucroAnual: number): number {
  const adicional =
    lucroAnual > IR_ADICIONAL_FAIXA_ANUAL
      ? (lucroAnual - IR_ADICIONAL_FAIXA_ANUAL) * IR_ADICIONAL_ALIQUOTA
      : 0;
  return lucroAnual * IR_ALIQUOTA + adicional;
}

/**
 * Estimativa de economia fiscal de uma doação.
 *
 * - "IR_devido": limite = IR estimado × deducaoLimite%; economia = o menor entre doação e limite.
 * - "despesa_operacional": limite = receita operacional × deducaoLimite%;
 *   economia = (o menor entre doação e limite) × alíquota base.
 * - sem regra (mecanismo não encontrado): tudo zero, sem limite nem IR.
 */
export function estimarBeneficioFiscal(
  regra: RegraDeducao | null | undefined,
  lucroAnual: number,
  receitaOperacional: number,
  valorDoacao: number,
): BeneficioFiscalEstimado {
  if (!regra)
    return { economiaEstimada: 0, valorEfetivo: 0, percentualDesconto: 0 };

  const IR_TOTAL = estimarIrDevido(lucroAnual);

  let economiaEstimada = 0;
  let limiteDeducao = 0;

  if (regra.deducaoTipo === "IR_devido") {
    limiteDeducao = IR_TOTAL * (regra.deducaoLimite / 100);
    economiaEstimada = Math.min(valorDoacao, limiteDeducao);
  } else if (regra.deducaoTipo === "despesa_operacional") {
    limiteDeducao = receitaOperacional * (regra.deducaoLimite / 100);
    const doacaoValida = Math.min(valorDoacao, limiteDeducao);
    economiaEstimada = doacaoValida * IR_ALIQUOTA; // economia pelo abatimento
  }

  const valorEfetivo = valorDoacao - economiaEstimada;
  const percentualDesconto =
    valorDoacao > 0 ? Math.round((economiaEstimada / valorDoacao) * 100) : 0;

  return {
    economiaEstimada,
    valorEfetivo,
    percentualDesconto,
    limiteDeducao,
    IR_TOTAL,
  };
}
