// Testes do roadmap. Rodar com: npm test
//
// O roadmap tem uma fonte (roadmap/roadmap.json) e três saídas geradas. Estes testes acusam
// saída que ficou para trás, texto sem tradução, dono sem ficha na squad, edital e número de
// mercado sem fonte, e etapa que aponta para tela que não existe.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { IDENTIDADES } from '../apps/web/src/lib/brand';
import { MODULOS } from '../apps/web/src/lib/perspective';
import { ROTULOS, acoesDoTema, carregarDados, contexto, diasEntre, indiceDaFase, marcos, preencher, rotasComPagina } from '../roadmap/base';
import { desatualizadas, saidas } from '../roadmap/gerar';

const dados = carregarDados();
const ctx = contexto();

/** Visita todo valor do JSON, com o caminho até ele. */
function visitar(valor: unknown, caminho: string, fn: (valor: unknown, caminho: string) => void): void {
  fn(valor, caminho);
  if (Array.isArray(valor)) valor.forEach((item, i) => visitar(item, `${caminho}[${i}]`, fn));
  else if (valor && typeof valor === 'object') {
    for (const [chave, item] of Object.entries(valor)) visitar(item, `${caminho}.${chave}`, fn);
  }
}

describe('roadmap gerado de uma fonte só', () => {
  it('as três saídas estão em dia com roadmap/roadmap.json', () => {
    assert.deepEqual(desatualizadas(), [], 'saída fora de dia. Rode: npm run roadmap');
  });

  it('todo texto existe em português e em inglês', () => {
    const faltas: string[] = [];
    visitar(dados, 'roadmap', (valor, caminho) => {
      if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return;
      const objeto = valor as Record<string, unknown>;
      if (!('pt' in objeto) && !('en' in objeto)) return;
      for (const idioma of ['pt', 'en']) {
        if (typeof objeto[idioma] !== 'string' || !(objeto[idioma] as string).trim()) faltas.push(`${caminho}.${idioma}`);
      }
    });
    assert.deepEqual(faltas, []);
  });

  it('o nome do produto não é escrito no JSON: vem de brand.ts pelo marcador {nome}', () => {
    const nomes = Object.values(IDENTIDADES).map((identidade) => identidade.nome);
    // "/ONGanizator" é o endereço do site e do repositório, não o nome na tela
    const padrao = new RegExp(`(?<!/)\\b(${nomes.join('|')})\\b`);
    const achados: string[] = [];
    visitar(dados, 'roadmap', (valor, caminho) => {
      if (typeof valor === 'string' && padrao.test(valor)) achados.push(caminho);
    });
    assert.deepEqual(achados, []);
  });

  it('todo marcador entre chaves é conhecido', () => {
    visitar(dados, 'roadmap', (valor) => {
      if (typeof valor === 'string') assert.doesNotThrow(() => preencher(valor, ctx));
    });
  });

  it('as fases estão em ordem, sem buraco, e a fase atual existe', () => {
    const fases = dados.fases as { id: string; inicio: string; fim: string; porta: { data: string } }[];
    assert.ok(fases.some((fase) => fase.id === dados.fase_atual), 'fase_atual não é uma fase');
    fases.forEach((fase, i) => {
      assert.ok(fase.inicio <= fase.fim, `${fase.id}: começa depois de terminar`);
      assert.ok(fase.porta.data.startsWith(fase.fim), `${fase.id}: a porta fica no último mês da fase`);
      if (i > 0) assert.ok(fases[i - 1].fim < fase.inicio, `${fase.id}: sobrepõe a fase anterior`);
    });
  });

  it('toda fase diz o que cada papel da squad entrega', () => {
    const papeis = (dados.squad.papeis as { id: string }[]).map((papel) => papel.id).sort();
    for (const fase of dados.fases) assert.deepEqual(Object.keys(fase.papeis).sort(), papeis, `fase ${fase.id}`);
  });

  it('todo dono de ação e de linha de custo é o founder ou um papel da squad', () => {
    const validos = new Set(['founder', ...(dados.squad.papeis as { id: string }[]).map((papel) => papel.id)]);
    for (const grupo of dados.proximos_passos) {
      for (const item of grupo.itens) assert.ok(validos.has(item.dono), `dono desconhecido: ${item.dono}`);
    }
    for (const linha of dados.orcamento.linhas) {
      if (linha.papel !== null) assert.ok(validos.has(linha.papel), `papel desconhecido: ${linha.papel}`);
    }
  });

  it('todo edital tem fonte, situação conhecida e data de conferência', () => {
    for (const grupo of dados.editais.grupos) {
      for (const item of grupo.itens) {
        assert.match(item.fonte.url, /^https:\/\//, `${item.nome}: fonte`);
        assert.ok(item.situacao in ROTULOS.situacaoEdital, `${item.nome}: situação ${item.situacao}`);
        assert.match(item.conferido_em, /^\d{4}-\d{2}-\d{2}$/, `${item.nome}: conferido_em`);
        assert.ok(item.conferido_em <= dados.atualizado_em, `${item.nome}: conferido depois da data do roadmap`);
      }
    }
  });

  it('todo prazo cabe na linha do tempo do painel', () => {
    for (const marco of marcos(dados)) {
      assert.ok(marco.data >= '2026-12-01' && marco.data <= '2027-12-31', `${marco.rotulo.pt}: ${marco.data}`);
    }
  });

  it('todo edital diz quem pode assinar a proposta', () => {
    for (const grupo of dados.editais.grupos) {
      for (const item of grupo.itens) {
        assert.ok(item.proponente.length > 0, `${item.nome}: falta quem assina`);
        for (const p of item.proponente) assert.ok(p in ROTULOS.proponente, `${item.nome}: proponente ${p}`);
      }
    }
  });

  it('todo evento tem fonte e data, ou o mês previsto quando a data não foi anunciada', () => {
    for (const evento of dados.eventos.itens) {
      assert.match(evento.fonte.url, /^https:\/\//, `${evento.nome}: fonte`);
      const comData = Boolean(evento.inicio && evento.fim);
      assert.ok(comData !== Boolean(evento.previsao), `${evento.nome}: ou a data, ou a previsão`);
      if (comData) assert.ok(evento.inicio <= evento.fim && evento.inicio >= dados.atualizado_em, `${evento.nome}: datas`);
      else assert.match(evento.previsao, /^\d{4}-\d{2}$/, `${evento.nome}: previsão`);
    }
  });

  it('todo número de mercado e toda regra de edital tem fonte e data de conferência', () => {
    const { mercado, jornada_edital: jornada, validacao } = dados;
    const comFonte: { onde: string; fonte?: { rotulo?: string; url?: string } }[] = [
      ...mercado.porque.flatMap((bloco: { id: string; fatos: { fonte: object }[] }) => bloco.fatos.map((fato, i) => ({ onde: `porque.${bloco.id}[${i}]`, fonte: fato.fonte }))),
      ...mercado.serie.linhas.map((linha: { indicador: { pt: string }; fonte: object }) => ({ onde: linha.indicador.pt, fonte: linha.fonte })),
      ...mercado.seis_meses.itens.map((item: { quando: string; fonte: object }) => ({ onde: `seis meses ${item.quando}`, fonte: item.fonte })),
      ...mercado.regras.itens.map((item: { fonte: object }, i: number) => ({ onde: `regras[${i}]`, fonte: item.fonte })),
      ...mercado.regiao.fontes.map((fonte: object, i: number) => ({ onde: `região[${i}]`, fonte })),
      ...jornada.tipos.map((tipo: { tipo: { pt: string }; fonte: object }) => ({ onde: tipo.tipo.pt, fonte: tipo.fonte })),
      ...jornada.etapas.filter((etapa: { fonte?: object }) => etapa.fonte).map((etapa: { etapa: { pt: string }; fonte: object }) => ({ onde: etapa.etapa.pt, fonte: etapa.fonte })),
      ...validacao.escala.fontes.map((fonte: object, i: number) => ({ onde: `régua[${i}]`, fonte })),
    ];
    assert.ok(comFonte.length > 30, 'o mercado ficou sem fontes?');
    for (const { onde, fonte } of comFonte) {
      assert.match(fonte?.url ?? '', /^https:\/\//, `${onde}: fonte`);
      assert.ok(fonte?.rotulo?.trim(), `${onde}: nome da fonte`);
    }
    const conferidos = [
      ...mercado.serie.linhas.map((linha: { conferido_em: string }) => linha.conferido_em),
      mercado.regiao.conferido_em,
      jornada.conferido_em,
      validacao.escala.conferido_em,
    ];
    for (const conferidoEm of conferidos) {
      assert.match(conferidoEm, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(conferidoEm <= dados.atualizado_em, `conferido depois da data do roadmap: ${conferidoEm}`);
    }
  });

  it('a série do mercado traz os mesmos anos em toda linha, e os seis meses são mesmo os últimos seis', () => {
    const anos = dados.mercado.serie.anos as string[];
    assert.ok(anos.length >= 3, 'a série cobre pelo menos três anos');
    for (const linha of dados.mercado.serie.linhas) assert.deepEqual(Object.keys(linha.valores), anos, linha.indicador.pt);
    for (const linha of dados.mercado.regiao.linhas) assert.deepEqual(Object.keys(linha.repasses), dados.mercado.regiao.anos, linha.lugar.pt);
    for (const item of dados.mercado.seis_meses.itens) {
      assert.match(item.quando, /^\d{4}-\d{2}(-\d{2})?$/, 'quando');
      const dia = item.quando.length === 7 ? `${item.quando}-01` : item.quando;
      const dias = diasEntre(dia, dados.atualizado_em);
      assert.ok(dias >= 0 && dias <= 184, `${item.quando}: fora dos últimos seis meses`);
    }
  });

  it('toda etapa do edital e toda tarefa da validação aponta para uma tela que existe, com o nome do menu', () => {
    const paginas = new Set(rotasComPagina());
    const telas: { rota: string; nome: { pt: string } }[] = [
      ...dados.jornada_edital.etapas.flatMap((etapa: { onde: object[] }) => etapa.onde),
      ...dados.validacao.tarefas,
    ];
    assert.ok(telas.length > 10);
    for (const tela of telas) {
      assert.ok(paginas.has(tela.rota), `não existe página em ${tela.rota}`);
      const modulo = MODULOS.find((m) => m.href === tela.rota);
      if (modulo) assert.equal(tela.nome.pt, modulo.label, `${tela.rota}: use o nome que está no menu`);
    }
    for (const etapa of dados.jornada_edital.etapas) {
      assert.ok(etapa.situacao in ROTULOS.situacaoEtapa, `${etapa.etapa.pt}: situação ${etapa.situacao}`);
      assert.ok(etapa.onde.length > 0, `${etapa.etapa.pt}: falta a tela`);
    }
  });

  it('a régua da validação está em ordem, com um só próximo passo, e todo passo tem dono', () => {
    const niveis = dados.validacao.escala.niveis as { trl: number; situacao: string; fase?: string }[];
    niveis.forEach((nivel, i) => {
      if (i > 0) assert.ok(niveis[i - 1].trl < nivel.trl, `TRL ${nivel.trl} fora de ordem`);
    });
    const proximo = niveis.findIndex((nivel) => nivel.situacao === 'proximo');
    assert.equal(niveis.filter((nivel) => nivel.situacao === 'proximo').length, 1, 'um próximo passo, nem mais nem menos');
    niveis.forEach((nivel, i) => {
      if (i < proximo) assert.equal(nivel.situacao, 'feito', `TRL ${nivel.trl}: antes do próximo passo, só o que está feito`);
      if (i > proximo) {
        assert.equal(nivel.situacao, 'fase', `TRL ${nivel.trl}: depois do próximo passo, a fase em que acontece`);
        assert.ok(indiceDaFase(dados, nivel.fase!) > indiceDaFase(dados, dados.fase_atual), `TRL ${nivel.trl}: fase que já passou`);
      }
    });
    const validos = new Set(['founder', ...(dados.squad.papeis as { id: string }[]).map((papel) => papel.id)]);
    for (const passo of dados.validacao.passos) assert.ok(validos.has(passo.dono), `dono desconhecido: ${passo.dono}`);
  });

  it('o calendário da validação tem prazo futuro e termina em uma porta de fase', () => {
    const acoes = acoesDoTema(dados, 'validacao');
    assert.ok(acoes.length >= 4, 'a validação precisa de um calendário');
    for (const acao of acoes) {
      assert.match(acao.prazo, /^\d{4}-\d{2}-\d{2}$/, acao.acao.pt);
      assert.ok(acao.prazo >= dados.atualizado_em && acao.prazo <= '2027-12-31', `${acao.acao.pt}: ${acao.prazo}`);
    }
    const portas = new Set((dados.fases as { porta: { data: string } }[]).map((fase) => fase.porta.data));
    assert.ok(portas.has(acoes[acoes.length - 1].prazo), 'a última ação da validação é a decisão em uma porta');
  });

  it('o painel traz todas as abas e os dois idiomas em quantidades iguais', () => {
    const painel = saidas().find((saida) => saida.caminho.endsWith('painel.html'))!.conteudo;
    for (const aba of Object.keys(ROTULOS.aba)) assert.ok(painel.includes(`id="aba-${aba}"`), `aba ${aba}`);
    const conta = (idioma: string) => painel.split(`<span lang="${idioma}">`).length - 1;
    assert.ok(conta('pt') > 200, 'o painel está vazio?');
    assert.equal(conta('en'), conta('pt'));
  });
});
