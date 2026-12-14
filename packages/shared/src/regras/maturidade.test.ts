// Testes das regras de maturidade e selos. Rodar com: npm test
//
// Fixam o comportamento que as telas mostram hoje. Se um teste quebrar,
// a regra mudou: ou foi sem querer (corrija o código) ou foi decisão
// (ajuste o teste no mesmo commit e diga o porquê na mensagem).

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  LIMIARES_NIVEL,
  LIMIARES_SELO,
  PESO_RESPOSTA,
  nivelPorScore,
  pontuarDiagnostico,
  pontuarDimensaoDiagnostico,
  pontuarDimensaoOnboarding,
  pontuarOnboarding,
  seloParaScore,
} from "./maturidade";

// Duas dimensões com pesos diferentes, para a média das dimensões
// não coincidir com o percentual ponderado geral.
const governanca = {
  id: "gov",
  titulo: "Governança",
  perguntas: [
    { id: "gov-1", peso: 3 },
    { id: "gov-2", peso: 2 },
    { id: "gov-3", peso: 1 },
  ],
};
const financeiro = {
  id: "fin",
  titulo: "Financeiro",
  perguntas: [
    { id: "fin-1", peso: 2 },
    { id: "fin-2", peso: 2 },
  ],
};
const dimensoes = [governanca, financeiro];

describe("diagnóstico (/diagnostico): resposta sim/não", () => {
  it("pontua a dimensão pela soma dos pesos respondidos com sim", () => {
    const r = pontuarDimensaoDiagnostico(governanca, {
      "gov-1": true,
      "gov-2": false,
    });
    assert.deepEqual(r, { pts: 3, max: 6, pct: 50 });
  });

  it("trata não, null e sem resposta como zero", () => {
    const r = pontuarDimensaoDiagnostico(governanca, {
      "gov-1": false,
      "gov-2": null,
    });
    assert.deepEqual(r, { pts: 0, max: 6, pct: 0 });
  });

  it("o score total é a média simples dos percentuais das dimensões", () => {
    const { porDimensao, scoreTotal } = pontuarDiagnostico(dimensoes, {
      "gov-1": true,
      "gov-2": false,
      "fin-1": true,
      "fin-2": true,
    });

    assert.deepEqual(
      porDimensao.map((d) => ({ id: d.dimensao.id, pts: d.pts, max: d.max, pct: d.pct })),
      [
        { id: "gov", pts: 3, max: 6, pct: 50 },
        { id: "fin", pts: 4, max: 4, pct: 100 },
      ],
    );
    // média de 50 e 100; o ponderado geral seria 70 (7 de 10)
    assert.equal(scoreTotal, 75);
  });

  it("devolve a própria dimensão recebida, com os campos extras", () => {
    const { porDimensao } = pontuarDiagnostico(dimensoes, {});
    assert.equal(porDimensao[0].dimensao, governanca);
    assert.equal(porDimensao[1].dimensao.titulo, "Financeiro");
  });

  it("vai de 0 (nenhum sim) a 100 (todos sim)", () => {
    assert.equal(pontuarDiagnostico(dimensoes, {}).scoreTotal, 0);
    assert.equal(
      pontuarDiagnostico(dimensoes, {
        "gov-1": true,
        "gov-2": true,
        "gov-3": true,
        "fin-1": true,
        "fin-2": true,
      }).scoreTotal,
      100,
    );
  });
});

describe("nivelPorScore", () => {
  it("usa os cortes 80, 65 e 45", () => {
    assert.deepEqual(LIMIARES_NIVEL, {
      referencia: 80,
      consolidado: 65,
      em_desenvolvimento: 45,
    });
  });

  it("classifica cada faixa, incluindo as bordas", () => {
    assert.equal(nivelPorScore(100), "referencia");
    assert.equal(nivelPorScore(80), "referencia");
    assert.equal(nivelPorScore(79), "consolidado");
    assert.equal(nivelPorScore(65), "consolidado");
    assert.equal(nivelPorScore(64), "em_desenvolvimento");
    assert.equal(nivelPorScore(45), "em_desenvolvimento");
    assert.equal(nivelPorScore(44), "iniciante");
    assert.equal(nivelPorScore(0), "iniciante");
  });
});

describe("onboarding (/onboarding): resposta sim/parcial/não", () => {
  it("sim vale o peso inteiro, parcial vale metade e não vale zero", () => {
    assert.deepEqual(PESO_RESPOSTA, { sim: 1, parcial: 0.5, nao: 0 });
  });

  it("o índice geral é o percentual ponderado sobre todas as perguntas", () => {
    const respostas = {
      "gov-1": "sim",
      "gov-2": "parcial",
      "gov-3": "nao",
      "fin-1": "parcial",
      // fin-2 sem resposta
    } as const;

    // 3 + 1 + 0 + 1 = 5 pontos de 10
    assert.equal(pontuarOnboarding(dimensoes, respostas), 50);
    // por dimensão: 4 de 6 e 1 de 4 (a média delas seria 46, não 50)
    assert.equal(pontuarDimensaoOnboarding(governanca, respostas), 67);
    assert.equal(pontuarDimensaoOnboarding(financeiro, respostas), 25);
  });

  it("trata null e sem resposta como zero", () => {
    assert.equal(pontuarOnboarding(dimensoes, { "gov-1": null }), 0);
    assert.equal(pontuarOnboarding(dimensoes, {}), 0);
  });

  it("vai até 100 quando tudo é sim", () => {
    assert.equal(
      pontuarOnboarding(dimensoes, {
        "gov-1": "sim",
        "gov-2": "sim",
        "gov-3": "sim",
        "fin-1": "sim",
        "fin-2": "sim",
      }),
      100,
    );
  });

  it("devolve 0 quando não há perguntas", () => {
    assert.equal(pontuarOnboarding([], {}), 0);
    assert.equal(pontuarDimensaoOnboarding({ id: "vazia", perguntas: [] }, {}), 0);
  });
});

describe("seloParaScore", () => {
  it("usa os cortes 40, 65 e 85", () => {
    assert.deepEqual(LIMIARES_SELO, { bronze: 40, prata: 65, ouro: 85 });
  });

  it("recomenda o selo de cada faixa, incluindo as bordas", () => {
    assert.equal(seloParaScore(100), "ouro");
    assert.equal(seloParaScore(85), "ouro");
    assert.equal(seloParaScore(84), "prata");
    assert.equal(seloParaScore(65), "prata");
    assert.equal(seloParaScore(64), "bronze");
    assert.equal(seloParaScore(40), "bronze");
    assert.equal(seloParaScore(39), null);
    assert.equal(seloParaScore(0), null);
  });
});

describe("decisão de produto em aberto", () => {
  it("as duas telas dão notas diferentes para as mesmas respostas", () => {
    // Mesmas respostas, escritas no formato de cada tela.
    const noDiagnostico = pontuarDiagnostico(dimensoes, {
      "gov-1": true,
      "gov-2": false,
      "fin-1": true,
      "fin-2": true,
    }).scoreTotal;
    const noOnboarding = pontuarOnboarding(dimensoes, {
      "gov-1": "sim",
      "gov-2": "nao",
      "fin-1": "sim",
      "fin-2": "sim",
    });

    // Quando o produto escolher uma regra só, este teste deve passar a
    // exigir notas iguais (ou ser removido junto com a regra descartada).
    assert.equal(noDiagnostico, 75);
    assert.equal(noOnboarding, 70);
  });
});
