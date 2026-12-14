// Testes das regras de match. Rodar com: npm test
//
// Fixam o comportamento que as telas mostram hoje. Se um teste quebrar,
// a regra mudou: ou foi sem querer (corrija o código) ou foi decisão
// (ajuste o teste no mesmo commit e diga o porquê na mensagem).

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  FAIXAS_MATCH,
  PESOS_MATCH,
  calcularScoreMatch,
  contarOdsEmComum,
  filtrarProjetosElegiveis,
  projetoElegivel,
  type PerfilInvestidor,
  type ProjetoParaMatch,
} from "./match";

const investidor: PerfilInvestidor = {
  ods: [4, 8, 10],
  ticketMin: 100_000,
  ticketMax: 500_000,
  regioes: ["SP", "RJ"],
};

const projeto: ProjetoParaMatch = {
  ods: [4, 10],
  status: "ativo",
  valorMeta: 300_000,
  valorCaptado: 150_000,
  estado: "SP",
};

describe("projetoElegivel (filtro sim/não)", () => {
  it("aceita projeto ativo, dentro do ticket, na região e com ODS em comum", () => {
    assert.equal(projetoElegivel(investidor, projeto), true);
  });

  it("recusa projeto que não está ativo", () => {
    assert.equal(
      projetoElegivel(investidor, { ...projeto, status: "em_avaliacao" }),
      false,
    );
    assert.equal(
      projetoElegivel(investidor, { ...projeto, status: "rascunho" }),
      false,
    );
  });

  it("aceita meta igual ao ticket mínimo ou ao máximo e recusa fora do intervalo", () => {
    assert.equal(projetoElegivel(investidor, { ...projeto, valorMeta: 100_000 }), true);
    assert.equal(projetoElegivel(investidor, { ...projeto, valorMeta: 500_000 }), true);
    assert.equal(projetoElegivel(investidor, { ...projeto, valorMeta: 99_999 }), false);
    assert.equal(projetoElegivel(investidor, { ...projeto, valorMeta: 500_001 }), false);
  });

  it("recusa projeto fora das regiões-alvo", () => {
    assert.equal(projetoElegivel(investidor, { ...projeto, estado: "PR" }), false);
  });

  it("aceita qualquer estado quando o investidor não definiu regiões", () => {
    assert.equal(
      projetoElegivel({ ...investidor, regioes: [] }, { ...projeto, estado: "PR" }),
      true,
    );
  });

  it("recusa projeto sem nenhum ODS em comum", () => {
    assert.equal(projetoElegivel(investidor, { ...projeto, ods: [13, 15] }), false);
  });
});

describe("filtrarProjetosElegiveis", () => {
  it("mantém só os elegíveis, na ordem original", () => {
    const a = { ...projeto, id: "a" };
    const b = { ...projeto, id: "b", status: "pausado" };
    const c = { ...projeto, id: "c", estado: "RJ" };
    const d = { ...projeto, id: "d", ods: [1] };

    const elegiveis = filtrarProjetosElegiveis(investidor, [a, b, c, d]);

    assert.deepEqual(
      elegiveis.map((p) => p.id),
      ["a", "c"],
    );
  });

  it("devolve lista vazia quando nada casa", () => {
    assert.deepEqual(
      filtrarProjetosElegiveis(investidor, [{ ...projeto, status: "encerrado" }]),
      [],
    );
  });
});

describe("contarOdsEmComum", () => {
  it("conta os ODS do projeto que estão no mandato do investidor", () => {
    assert.equal(contarOdsEmComum([4, 8, 10], [4, 10]), 2);
    assert.equal(contarOdsEmComum([4, 8, 10], [10, 13]), 1);
    assert.equal(contarOdsEmComum([4, 8, 10], [1, 2]), 0);
    assert.equal(contarOdsEmComum([], [1, 2]), 0);
  });
});

describe("calcularScoreMatch (score de 0 a 100)", () => {
  it("os pesos somam 100", () => {
    const soma = Object.values(PESOS_MATCH).reduce((s, v) => s + v, 0);
    assert.equal(soma, 100);
  });

  it("caso de referência: 2 de 3 ODS, na região, meta no centro do ticket, ONG 80, 50% captado", () => {
    const r = calcularScoreMatch(investidor, projeto, 80);

    assert.deepEqual(r, {
      total: 80,
      breakdown: {
        ods: { score: 27, max: 40, label: "2/3 ODS em comum" },
        geografia: { score: 20, max: 20, label: "SP dentro das regiões alvo" },
        ticket: { score: 20, max: 20, label: "Ticket do projeto dentro do range" },
        maturidade: { score: 8, max: 10, label: "Score ONG: 80/100" },
        tracao: { score: 5, max: 10, label: "50% captado" },
      },
    });
  });

  it("devolve os critérios na ordem em que a tela mostra", () => {
    const r = calcularScoreMatch(investidor, projeto, 80);
    assert.deepEqual(Object.keys(r.breakdown), [
      "ods",
      "geografia",
      "ticket",
      "maturidade",
      "tracao",
    ]);
  });

  it("o total é a soma dos critérios", () => {
    const r = calcularScoreMatch(investidor, { ...projeto, estado: "BA" }, 55);
    const soma = Object.values(r.breakdown).reduce((s, c) => s + c.score, 0);
    assert.equal(r.total, soma);
  });

  describe("ODS (40)", () => {
    it("divide os ODS em comum pelo maior dos dois conjuntos", () => {
      const todos = calcularScoreMatch(investidor, { ...projeto, ods: [4, 8, 10] }, 80);
      assert.equal(todos.breakdown.ods.score, 40);

      const umDeTres = calcularScoreMatch(investidor, { ...projeto, ods: [4] }, 80);
      assert.equal(umDeTres.breakdown.ods.score, 13); // 1/3 de 40 = 13,3
      assert.equal(umDeTres.breakdown.ods.label, "1/3 ODS em comum");

      const nenhum = calcularScoreMatch(investidor, { ...projeto, ods: [1, 2] }, 80);
      assert.equal(nenhum.breakdown.ods.score, 0);
    });

    it("projeto com mais ODS que o investidor dilui o score", () => {
      const r = calcularScoreMatch(investidor, { ...projeto, ods: [4, 10, 1, 2, 3] }, 80);
      assert.equal(r.breakdown.ods.score, 16); // 2/5 de 40
      assert.equal(r.breakdown.ods.label, "2/5 ODS em comum");
    });
  });

  describe("geografia (20)", () => {
    it("dá 20 na região-alvo e 0 fora dela", () => {
      assert.equal(calcularScoreMatch(investidor, projeto, 80).breakdown.geografia.score, 20);

      const fora = calcularScoreMatch(investidor, { ...projeto, estado: "PR" }, 80);
      assert.equal(fora.breakdown.geografia.score, 0);
      assert.equal(fora.breakdown.geografia.label, "Fora das regiões alvo");
    });

    it("dá 10 quando o investidor não definiu regiões", () => {
      const r = calcularScoreMatch({ ...investidor, regioes: [] }, projeto, 80);
      assert.equal(r.breakdown.geografia.score, 10);
      // Comportamento atual: o texto diz "fora" mesmo com 10 pontos.
      assert.equal(r.breakdown.geografia.label, "Fora das regiões alvo");
    });
  });

  describe("ticket (20)", () => {
    const ticketDe = (valorMeta: number) =>
      calcularScoreMatch(investidor, { ...projeto, valorMeta, valorCaptado: 0 }, 80).breakdown.ticket.score;

    it("é máximo no centro do intervalo e cai até 0 nas bordas", () => {
      assert.equal(ticketDe(300_000), 20); // centro
      assert.equal(ticketDe(200_000), 10); // meio caminho
      assert.equal(ticketDe(400_000), 10);
      assert.equal(ticketDe(100_000), 0); // borda inferior
      assert.equal(ticketDe(500_000), 0); // borda superior
    });

    it("dá 5 acima do ticket máximo e 0 abaixo do mínimo", () => {
      assert.equal(ticketDe(500_001), 5);
      assert.equal(ticketDe(2_000_000), 5);
      assert.equal(ticketDe(99_999), 0);
    });

    it("dá 20 quando mínimo e máximo são iguais à meta", () => {
      const r = calcularScoreMatch(
        { ...investidor, ticketMin: 300_000, ticketMax: 300_000 },
        projeto,
        80,
      );
      assert.equal(r.breakdown.ticket.score, 20);
    });

    it("mantém o mesmo texto dentro ou fora do intervalo (comportamento atual)", () => {
      const fora = calcularScoreMatch(investidor, { ...projeto, valorMeta: 99_999 }, 80);
      assert.equal(fora.breakdown.ticket.label, "Ticket do projeto dentro do range");
    });
  });

  describe("maturidade da ONG (10)", () => {
    it("é o score da organização dividido por 10", () => {
      assert.equal(calcularScoreMatch(investidor, projeto, 100).breakdown.maturidade.score, 10);
      assert.equal(calcularScoreMatch(investidor, projeto, 72).breakdown.maturidade.score, 7);
      assert.equal(calcularScoreMatch(investidor, projeto, 0).breakdown.maturidade.score, 0);
    });

    it("vale 0 quando a organização não foi encontrada", () => {
      const r = calcularScoreMatch(investidor, projeto);
      assert.equal(r.breakdown.maturidade.score, 0);
      assert.equal(r.breakdown.maturidade.label, "Score ONG: 0/100");
      assert.equal(calcularScoreMatch(investidor, projeto, null).breakdown.maturidade.score, 0);
    });
  });

  describe("tração (10)", () => {
    const tracaoDe = (valorCaptado: number) =>
      calcularScoreMatch(investidor, { ...projeto, valorCaptado }, 80).breakdown.tracao;

    it("é a fração da meta já captada", () => {
      assert.deepEqual(tracaoDe(0), { score: 0, max: 10, label: "0% captado" });
      assert.deepEqual(tracaoDe(90_000), { score: 3, max: 10, label: "30% captado" });
      assert.deepEqual(tracaoDe(300_000), { score: 10, max: 10, label: "100% captado" });
    });

    it("não tem teto: captação acima da meta passa de 10 pontos (comportamento atual)", () => {
      assert.deepEqual(tracaoDe(450_000), { score: 15, max: 10, label: "150% captado" });
    });
  });
});

describe("FAIXAS_MATCH", () => {
  it("excelente a partir de 70 e bom a partir de 45", () => {
    assert.deepEqual(FAIXAS_MATCH, { excelente: 70, bom: 45 });
  });
});
