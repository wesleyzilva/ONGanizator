// Testes do roadmap. Rodar com: npm test
//
// O roadmap tem uma fonte (roadmap/roadmap.json) e três saídas geradas. Estes testes acusam
// saída que ficou para trás, texto sem tradução, dono sem ficha na squad e edital sem fonte.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { IDENTIDADES } from '../apps/web/src/lib/brand';
import { ROTULOS, carregarDados, contexto, marcos, preencher } from '../roadmap/base';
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

  it('o painel traz todas as abas e os dois idiomas em quantidades iguais', () => {
    const painel = saidas().find((saida) => saida.caminho.endsWith('painel.html'))!.conteudo;
    for (const aba of Object.keys(ROTULOS.aba)) assert.ok(painel.includes(`id="aba-${aba}"`), `aba ${aba}`);
    const conta = (idioma: string) => painel.split(`<span lang="${idioma}">`).length - 1;
    assert.ok(conta('pt') > 200, 'o painel está vazio?');
    assert.equal(conta('en'), conta('pt'));
  });
});
