// Testes da estimativa de benefício fiscal. Rodar com: npm test
//
// Fixam a conta que a calculadora de /captacao faz hoje. Eles NÃO atestam
// que a regra fiscal está correta: isso depende de revisão de contador ou
// advogado (ver Arquitetura-IA-Independencia.md). Se a revisão mudar uma
// alíquota, base ou limite, ajuste o código e estes testes no mesmo commit.

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  IR_ADICIONAL_ALIQUOTA,
  IR_ADICIONAL_FAIXA_ANUAL,
  IR_ALIQUOTA,
  estimarBeneficioFiscal,
  estimarIrDevido,
} from "./fiscal";

/** Compara valores em reais com folga de um centésimo de centavo. */
function assertReais(obtido: number | undefined, esperado: number) {
  assert.ok(
    obtido !== undefined && Math.abs(obtido - esperado) < 0.0001,
    `esperado ${esperado}, obtido ${obtido}`,
  );
}

const ABATE_DO_IR_1 = { deducaoTipo: "IR_devido", deducaoLimite: 1 };
const ABATE_DO_IR_4 = { deducaoTipo: "IR_devido", deducaoLimite: 4 };
const DESPESA_2 = { deducaoTipo: "despesa_operacional", deducaoLimite: 2 };
const SEM_DEDUCAO = { deducaoTipo: "nao_aplicavel", deducaoLimite: 0 };

describe("estimarIrDevido", () => {
  it("usa 15% sobre o lucro e 10% adicional acima de R$ 240 mil por ano", () => {
    assert.equal(IR_ALIQUOTA, 0.15);
    assert.equal(IR_ADICIONAL_ALIQUOTA, 0.1);
    assert.equal(IR_ADICIONAL_FAIXA_ANUAL, 240_000);
  });

  it("não cobra adicional até R$ 240 mil, inclusive", () => {
    assertReais(estimarIrDevido(200_000), 30_000);
    assertReais(estimarIrDevido(240_000), 36_000);
  });

  it("cobra adicional só sobre o que passa de R$ 240 mil", () => {
    // 150.000 + 10% de 760.000
    assertReais(estimarIrDevido(1_000_000), 226_000);
  });

  it("devolve zero para lucro zero", () => {
    assert.equal(estimarIrDevido(0), 0);
  });
});

describe("estimarBeneficioFiscal", () => {
  describe('mecanismo que abate do IR devido ("IR_devido")', () => {
    it("limita a economia ao percentual do IR estimado", () => {
      const r = estimarBeneficioFiscal(ABATE_DO_IR_1, 1_000_000, 5_000_000, 10_000);

      assertReais(r.IR_TOTAL, 226_000);
      assertReais(r.limiteDeducao, 2_260); // 1% do IR
      assertReais(r.economiaEstimada, 2_260);
      assertReais(r.valorEfetivo, 7_740);
      assert.equal(r.percentualDesconto, 23); // 22,6% arredondado
    });

    it("abate a doação inteira quando ela cabe no limite", () => {
      const r = estimarBeneficioFiscal(ABATE_DO_IR_4, 1_000_000, 5_000_000, 5_000);

      assertReais(r.limiteDeducao, 9_040); // 4% do IR
      assertReais(r.economiaEstimada, 5_000);
      assertReais(r.valorEfetivo, 0);
      assert.equal(r.percentualDesconto, 100);
    });

    it("não depende da receita operacional", () => {
      const a = estimarBeneficioFiscal(ABATE_DO_IR_1, 1_000_000, 5_000_000, 10_000);
      const b = estimarBeneficioFiscal(ABATE_DO_IR_1, 1_000_000, 0, 10_000);
      assert.deepEqual(a, b);
    });
  });

  describe('mecanismo que entra como despesa ("despesa_operacional")', () => {
    it("calcula o limite sobre a receita operacional e economiza 15% da doação válida", () => {
      const r = estimarBeneficioFiscal(DESPESA_2, 1_000_000, 5_000_000, 50_000);

      assertReais(r.limiteDeducao, 100_000); // 2% da receita operacional
      assertReais(r.economiaEstimada, 7_500); // 15% de 50.000
      assertReais(r.valorEfetivo, 42_500);
      assert.equal(r.percentualDesconto, 15);
    });

    it("só considera a parte da doação que cabe no limite", () => {
      const r = estimarBeneficioFiscal(DESPESA_2, 1_000_000, 5_000_000, 250_000);

      assertReais(r.limiteDeducao, 100_000);
      assertReais(r.economiaEstimada, 15_000); // 15% de 100.000
      assertReais(r.valorEfetivo, 235_000);
      assert.equal(r.percentualDesconto, 6);
    });

    it("a economia não depende do lucro anual", () => {
      const a = estimarBeneficioFiscal(DESPESA_2, 1_000_000, 5_000_000, 50_000);
      const b = estimarBeneficioFiscal(DESPESA_2, 300_000, 5_000_000, 50_000);
      assertReais(b.economiaEstimada, a.economiaEstimada);
      assertReais(b.limiteDeducao, a.limiteDeducao ?? NaN);
    });
  });

  describe("mecanismo sem dedução", () => {
    it("não gera economia, mas informa o IR estimado", () => {
      const r = estimarBeneficioFiscal(SEM_DEDUCAO, 1_000_000, 5_000_000, 50_000);

      assert.equal(r.economiaEstimada, 0);
      assert.equal(r.limiteDeducao, 0);
      assert.equal(r.valorEfetivo, 50_000);
      assert.equal(r.percentualDesconto, 0);
      assertReais(r.IR_TOTAL, 226_000);
    });
  });

  describe("casos de borda", () => {
    it("mecanismo não encontrado devolve zeros, sem limite nem IR", () => {
      assert.deepEqual(estimarBeneficioFiscal(undefined, 1_000_000, 5_000_000, 50_000), {
        economiaEstimada: 0,
        valorEfetivo: 0,
        percentualDesconto: 0,
      });
      assert.deepEqual(estimarBeneficioFiscal(null, 1_000_000, 5_000_000, 50_000), {
        economiaEstimada: 0,
        valorEfetivo: 0,
        percentualDesconto: 0,
      });
    });

    it("doação zero não divide por zero", () => {
      const r = estimarBeneficioFiscal(ABATE_DO_IR_1, 1_000_000, 5_000_000, 0);
      assert.equal(r.economiaEstimada, 0);
      assert.equal(r.valorEfetivo, 0);
      assert.equal(r.percentualDesconto, 0);
    });

    it("lucro zero zera a economia de quem abate do IR", () => {
      const r = estimarBeneficioFiscal(ABATE_DO_IR_1, 0, 5_000_000, 10_000);
      assert.equal(r.economiaEstimada, 0);
      assert.equal(r.valorEfetivo, 10_000);
    });
  });
});
