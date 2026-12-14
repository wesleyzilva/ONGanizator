// Testes do menu e das permissões. Rodar com: npm test
//
// O menu de cada perfil e a permissão de rota saem de uma lista só (MODULOS).
// A foto abaixo foi tirada antes de a lista ser unificada: se um destes testes
// quebrar, alguém ganhou ou perdeu acesso a uma tela. Só mude a foto se a
// mudança de acesso for decisão, e diga isso na mensagem do commit.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

import { MODULOS, ROTAS_FORA_DO_MENU, getMenuGroupsForPerspective, isRouteAllowed, type Perspective } from './perspective';

const PERFIS: Perspective[] = ['adm', 'ong', 'investidor', 'advogado', 'contador', 'fundacao'];

// Menu de cada perfil: grupo e, dentro dele, "rótulo|rota", na ordem em que aparecem.
const MENU_ESPERADO: Record<Perspective, [string, string[]][]> = {"adm": [["Principal", ["Dashboard|/", "Organizações|/organizacoes", "Projetos|/projetos", "Financiadores|/investidores"]], ["Captação", ["Prospecção|/crm", "Incentivos Fiscais|/captacao", "Marketplace|/marketplace", "Crowdfunding|/crowdfunding"]], ["Governança", ["Diagnóstico|/diagnostico", "Risco|/risco", "Contabilidade|/contabilidade"]], ["Impacto", ["Monitoramento|/monitoramento", "Impacto & ESG|/impacto", "Mentoria|/mentoria"]], ["Institucional", ["Para Investidores|/para-investidores", "Para Profissionais|/para-profissionais"]], ["Configuração", ["Usuários / Perfil|/perfil", "Permissões|/permissoes", "White-label|/configuracoes", "Identidade visual|/identidade", "Demo|/demo"]]], "ong": [["Principal", ["Dashboard|/", "Organizações|/organizacoes", "Projetos|/projetos"]], ["Captação", ["Marketplace|/marketplace", "Crowdfunding|/crowdfunding"]], ["Governança", ["Diagnóstico|/diagnostico"]], ["Impacto", ["Monitoramento|/monitoramento", "Impacto & ESG|/impacto", "Mentoria|/mentoria"]]], "investidor": [["Principal", ["Dashboard|/", "Projetos|/projetos", "Financiadores|/investidores"]], ["Captação", ["Marketplace|/marketplace", "Crowdfunding|/crowdfunding"]], ["Impacto", ["Impacto & ESG|/impacto"]], ["Institucional", ["Para Investidores|/para-investidores"]]], "advogado": [["Principal", ["Dashboard|/", "Organizações|/organizacoes", "Projetos|/projetos", "Financiadores|/investidores"]], ["Captação", ["Prospecção|/crm", "Incentivos Fiscais|/captacao"]], ["Governança", ["Risco|/risco"]], ["Institucional", ["Para Profissionais|/para-profissionais"]]], "contador": [["Principal", ["Dashboard|/", "Organizações|/organizacoes", "Projetos|/projetos"]], ["Captação", ["Incentivos Fiscais|/captacao"]], ["Governança", ["Contabilidade|/contabilidade"]], ["Impacto", ["Monitoramento|/monitoramento"]], ["Institucional", ["Para Profissionais|/para-profissionais"]]], "fundacao": [["Principal", ["Dashboard|/", "Projetos|/projetos", "Financiadores|/investidores"]], ["Captação", ["Marketplace|/marketplace"]], ["Governança", ["Diagnóstico|/diagnostico"]], ["Impacto", ["Monitoramento|/monitoramento", "Impacto & ESG|/impacto"]], ["Institucional", ["Para Investidores|/para-investidores"]]]};

// Rotas de amostra (as conhecidas, subrotas e algumas que não existem) e quem pode abrir cada uma.
const AMOSTRAS: string[] = ["/", "/captacao", "/configuracoes", "/contabilidade", "/crm", "/crm/lead", "/crm/outra", "/crowdfunding", "/demo", "/diagnostico", "/identidade", "/impacto", "/investidores", "/investidores/inv-001/match", "/login", "/marketplace", "/mentoria", "/monitoramento", "/nao-existe", "/onboarding", "/organizacoes", "/organizacoes/org-001/editar", "/para-investidores", "/para-profissionais", "/perfil", "/perfil/x", "/permissoes", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/projetosx", "/registro", "/risco"];
const ACESSO_ESPERADO: Record<Perspective, string[]> = {"adm": ["/", "/captacao", "/configuracoes", "/contabilidade", "/crm", "/crm/lead", "/crm/outra", "/crowdfunding", "/demo", "/diagnostico", "/identidade", "/impacto", "/investidores", "/investidores/inv-001/match", "/login", "/marketplace", "/mentoria", "/monitoramento", "/onboarding", "/organizacoes", "/organizacoes/org-001/editar", "/para-investidores", "/para-profissionais", "/perfil", "/perfil/x", "/permissoes", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro", "/risco"], "ong": ["/", "/crowdfunding", "/diagnostico", "/impacto", "/login", "/marketplace", "/mentoria", "/monitoramento", "/onboarding", "/organizacoes", "/organizacoes/org-001/editar", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro"], "investidor": ["/", "/crowdfunding", "/impacto", "/investidores", "/investidores/inv-001/match", "/login", "/marketplace", "/para-investidores", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro"], "advogado": ["/", "/captacao", "/crm", "/crm/lead", "/crm/outra", "/investidores", "/investidores/inv-001/match", "/login", "/organizacoes", "/organizacoes/org-001/editar", "/para-profissionais", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro", "/risco"], "contador": ["/", "/captacao", "/contabilidade", "/login", "/monitoramento", "/organizacoes", "/organizacoes/org-001/editar", "/para-profissionais", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro"], "fundacao": ["/", "/diagnostico", "/impacto", "/investidores", "/investidores/inv-001/match", "/login", "/marketplace", "/monitoramento", "/para-investidores", "/projetos", "/projetos/prj-001", "/projetos/prj-001/proposta", "/registro"]};

describe('menu por perfil', () => {
  for (const perfil of PERFIS) {
    it(`${perfil}: mesmos grupos e itens, na mesma ordem`, () => {
      const menu = getMenuGroupsForPerspective(perfil).map((g) => [g.label, g.items.map((i) => `${i.label}|${i.href}`)]);
      assert.deepEqual(menu, MENU_ESPERADO[perfil]);
    });
  }

  it('o item do menu leva só rótulo, rota e ícone', () => {
    for (const grupo of getMenuGroupsForPerspective('adm')) {
      for (const item of grupo.items) assert.deepEqual(Object.keys(item).sort(), ['Icon', 'href', 'label']);
    }
  });
});

describe('permissão de rota por perfil', () => {
  for (const perfil of PERFIS) {
    it(`${perfil}: abre exatamente as mesmas rotas de antes`, () => {
      assert.deepEqual(AMOSTRAS.filter((rota) => isRouteAllowed(perfil, rota)), ACESSO_ESPERADO[perfil]);
    });
  }

  it('subrota herda a permissão; nome parecido não', () => {
    assert.equal(isRouteAllowed('ong', '/projetos/prj-001/proposta'), true);
    assert.equal(isRouteAllowed('ong', '/projetosx'), false);
    assert.equal(isRouteAllowed('investidor', '/organizacoes'), false);
    assert.equal(isRouteAllowed('adm', '/nao-existe'), false);
  });
});

describe('lista de módulos', () => {
  it('cada rota aparece uma vez só', () => {
    const rotas = [...MODULOS, ...ROTAS_FORA_DO_MENU].map((m) => m.href);
    assert.deepEqual(rotas, [...new Set(rotas)]);
  });

  it('todo módulo tem rótulo, ícone e ao menos um perfil', () => {
    for (const m of MODULOS) {
      assert.ok(m.label.trim().length > 0 && m.grupo.trim().length > 0, `módulo sem rótulo ou grupo: ${m.href}`);
      assert.ok(m.Icon, `módulo sem ícone: ${m.href}`);
      assert.ok(m.perfis.length > 0, `módulo sem nenhum perfil: ${m.href}`);
      assert.ok(m.href.startsWith('/'), `rota tem de começar com barra: ${m.href}`);
    }
  });

  it('o administrador usa todos os módulos', () => {
    for (const m of MODULOS) assert.ok(m.perfis.includes('adm'), `o administrador ficou sem ${m.href}`);
  });

  it('módulos do mesmo grupo ficam juntos, para o menu não repetir o grupo', () => {
    const ordem = MODULOS.map((m) => m.grupo).filter((g, i, todos) => i === 0 || todos[i - 1] !== g);
    assert.deepEqual(ordem, [...new Set(ordem)]);
  });
});

describe('módulos e páginas andam juntos', () => {
  const APP = join(__dirname, '..', 'app');

  function paginas(pasta: string): string[] {
    return readdirSync(pasta).flatMap((nome) => {
      const caminho = join(pasta, nome);
      if (statSync(caminho).isDirectory()) return paginas(caminho);
      return nome === 'page.tsx' ? [caminho] : [];
    });
  }

  /** src/app/projetos/[id]/page.tsx -> /projetos/[id] */
  const rotaDa = (arquivo: string) => '/' + relative(APP, join(arquivo, '..')).split(sep).join('/');

  it('todo módulo e toda rota fora do menu têm página em src/app', () => {
    for (const { href } of [...MODULOS, ...ROTAS_FORA_DO_MENU]) {
      const arquivo = join(APP, ...href.split('/').filter(Boolean), 'page.tsx');
      assert.ok(existsSync(arquivo), `${href} está na lista de módulos, mas não existe ${relative(join(APP, '..', '..'), arquivo)}`);
    }
  });

  it('toda página pertence a um módulo: página nova sem entrada na lista ficaria inacessível', () => {
    const rotas = [...MODULOS, ...ROTAS_FORA_DO_MENU].map((m) => m.href);
    const orfas = paginas(APP)
      .map(rotaDa)
      .map((rota) => (rota === '/' ? '/' : rota.replace(/\/$/, '')))
      .filter((rota) => !rotas.some((href) => rota === href || rota.startsWith(href + '/')));
    assert.deepEqual(orfas, [], `páginas sem módulo em lib/perspective.ts: ${orfas.join(', ')}`);
  });
});
