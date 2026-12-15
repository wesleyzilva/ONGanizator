// Base do gerador do roadmap: dados, números tirados do código, rótulos e formatos de data.
// A fonte é roadmap/roadmap.json. Nada aqui usa a data de hoje: a saída só muda quando a fonte muda.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { IDENTIDADES, IDENTIDADE_PADRAO, montarMarca } from '../apps/web/src/lib/brand';
import { MODULOS } from '../apps/web/src/lib/perspective';

export type Idioma = 'pt' | 'en';
export type Bi = Record<Idioma, string>;

export const IDIOMAS: Idioma[] = ['pt', 'en'];
export const RAIZ = join(__dirname, '..');
export const REPO = 'https://github.com/wesleyzilva/ONGanizator';
export const SITE = 'https://wesleyzilva.github.io/ONGanizator';
export const FONTE = 'roadmap/roadmap.json';

/** Dias depois dos quais um edital conferido aparece como "conferir de novo". */
export const VALIDADE_DA_CONFERENCIA = 30;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Dados = any;

export function carregarDados(): Dados {
  return JSON.parse(readFileSync(join(RAIZ, FONTE), 'utf8'));
}

function contarPaginas(pasta: string): number {
  return readdirSync(pasta).reduce((total, nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return total + contarPaginas(caminho);
    return total + (nome === 'page.tsx' ? 1 : 0);
  }, 0);
}

/** O que o roadmap tira do código, para o documento não divergir dele. */
export function contexto() {
  const marca = montarMarca(IDENTIDADES[IDENTIDADE_PADRAO]);
  return {
    marca,
    valores: {
      nome: marca.nome,
      oNome: marca.oNome,
      ONome: marca.ONome,
      doNome: marca.doNome,
      noNome: marca.noNome,
      aoNome: marca.aoNome,
      peloNome: marca.peloNome,
      paginas: String(contarPaginas(join(RAIZ, 'apps', 'web', 'src', 'app'))),
      modulos: String(MODULOS.length),
      perfis: String(new Set(MODULOS.flatMap((m) => m.perfis)).size),
    } as Record<string, string>,
  };
}

export type Contexto = ReturnType<typeof contexto>;

/** Troca {nome}, {paginas} e os demais marcadores pelo valor que vem do código. */
export function preencher(texto: string, ctx: Contexto): string {
  return texto.replace(/\{(\w+)\}/g, (tudo, chave: string) => {
    if (!(chave in ctx.valores)) throw new Error(`Marcador desconhecido no roadmap: ${tudo}`);
    return ctx.valores[chave];
  });
}

const MESES: Record<Idioma, string[]> = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** '2027-01-26' vira 26/01/2027 em português e 26 Jan 2027 em inglês. */
export function fmtData(iso: string, idioma: Idioma): string {
  const [ano, mes, dia] = iso.split('-');
  return idioma === 'pt' ? `${dia}/${mes}/${ano}` : `${Number(dia)} ${MESES.en[Number(mes) - 1]} ${ano}`;
}

/** '2027-01-26' vira 26/01 em português e 26 Jan em inglês. */
export function fmtDiaMes(iso: string, idioma: Idioma): string {
  const [, mes, dia] = iso.split('-');
  return idioma === 'pt' ? `${dia}/${mes}` : `${Number(dia)} ${MESES.en[Number(mes) - 1]}`;
}

/** '2026-12' vira dez/2026 em português e Dec 2026 em inglês. */
export function fmtMes(anoMes: string, idioma: Idioma): string {
  const [ano, mes] = anoMes.split('-');
  const nome = MESES[idioma][Number(mes) - 1];
  return idioma === 'pt' ? `${nome}/${ano}` : `${nome} ${ano}`;
}

/** Fato com dia ('2026-11-04') ou só com mês ('2026-10'). */
export function fmtQuando(iso: string, idioma: Idioma): string {
  return iso.length === 7 ? fmtMes(iso, idioma) : fmtData(iso, idioma);
}

export function nomeDoMes(indice: number, idioma: Idioma): string {
  return MESES[idioma][indice];
}

export function periodo(fase: { inicio: string; fim: string }, idioma: Idioma): string {
  const meio = idioma === 'pt' ? ' a ' : ' to ';
  return `${fmtMes(fase.inicio, idioma)}${meio}${fmtMes(fase.fim, idioma)}`;
}

/** Do dia 13 ao 16 de abril: 13 a 16/04/2027 em português, 13–16 Apr 2027 em inglês. */
export function fmtIntervalo(inicio: string, fim: string, idioma: Idioma): string {
  const [anoI, mesI, diaI] = inicio.split('-');
  const [anoF, mesF, diaF] = fim.split('-');
  if (inicio === fim) return fmtData(inicio, idioma);
  if (anoI === anoF && mesI === mesF) {
    return idioma === 'pt' ? `${diaI} a ${diaF}/${mesF}/${anoF}` : `${Number(diaI)}–${Number(diaF)} ${MESES.en[Number(mesF) - 1]} ${anoF}`;
  }
  return idioma === 'pt' ? `${fmtDiaMes(inicio, 'pt')} a ${fmtData(fim, 'pt')}` : `${fmtDiaMes(inicio, 'en')} – ${fmtData(fim, 'en')}`;
}

/** Evento com data: o intervalo. Sem data anunciada: o mês previsto e o aviso. */
export function quandoDoEvento(evento: { inicio?: string; fim?: string; previsao?: string }, idioma: Idioma): string {
  if (evento.inicio && evento.fim) return fmtIntervalo(evento.inicio, evento.fim, idioma);
  if (!evento.previsao) throw new Error('Evento sem data e sem previsão');
  return `${fmtMes(evento.previsao, idioma)}, ${ROTULOS.dataNaoAnunciada[idioma]}`;
}

/** Eventos em ordem de data; o que só tem previsão entra pelo começo do mês. */
export function eventosEmOrdem(dados: Dados): Dados[] {
  const chave = (evento: Dados) => evento.inicio ?? `${evento.previsao}-01`;
  return [...dados.eventos.itens].sort((a: Dados, b: Dados) => chave(a).localeCompare(chave(b)));
}

export function diasEntre(deIso: string, ateIso: string): number {
  return Math.round((Date.parse(`${ateIso}T00:00:00Z`) - Date.parse(`${deIso}T00:00:00Z`)) / 86_400_000);
}

/** Edital conferido há mais tempo que a validade, contado da data do roadmap. */
export function conferenciaVencida(dados: Dados, conferidoEm: string): boolean {
  return diasEntre(conferidoEm, dados.atualizado_em) > VALIDADE_DA_CONFERENCIA;
}

/** Todos os prazos com data: os dos editais e as portas das fases, em ordem. */
export function marcos(dados: Dados): { data: string; rotulo: Bi; tipo: 'edital' | 'porta' }[] {
  const lista: { data: string; rotulo: Bi; tipo: 'edital' | 'porta' }[] = [];
  for (const grupo of dados.editais.grupos) {
    for (const item of grupo.itens) {
      for (const prazo of item.prazos) lista.push({ data: prazo.data, rotulo: prazo.rotulo, tipo: 'edital' });
    }
  }
  dados.fases.forEach((fase: Dados, i: number) => {
    lista.push({
      data: fase.porta.data,
      rotulo: { pt: `Porta da fase ${i + 1}`, en: `Phase ${i + 1} gate` },
      tipo: 'porta',
    });
  });
  return lista.sort((a, b) => a.data.localeCompare(b.data));
}

/** Ações dos próximos passos que pertencem a um tema, em ordem de prazo. */
export function acoesDoTema(dados: Dados, tema: string): Dados[] {
  return dados.proximos_passos
    .flatMap((grupo: Dados) => grupo.itens)
    .filter((item: Dados) => item.tema === tema)
    .sort((a: Dados, b: Dados) => String(a.prazo).localeCompare(String(b.prazo)));
}

/** Toda rota que tem página no site, como '/projetos/novo'. */
export function rotasComPagina(pasta = join(RAIZ, 'apps', 'web', 'src', 'app'), prefixo = ''): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return rotasComPagina(caminho, `${prefixo}/${nome}`);
    return nome === 'page.tsx' ? [prefixo || '/'] : [];
  });
}

export const ROTULOS = {
  secao: {
    onde: { pt: 'Onde estamos', en: 'Where we are' },
    mercado: { pt: 'Por que importa e tamanho do mercado', en: 'Why it matters and market size' },
    jornada: { pt: 'Como funciona um edital e onde {oNome} entra', en: 'How a grant call works and where {nome} comes in' },
    validacao: { pt: 'Protótipo com validação', en: 'Validated prototype' },
    squad: { pt: 'Squad', en: 'Squad' },
    okrs: { pt: 'OKRs', en: 'OKRs' },
    fases: { pt: 'Fases de execução e portas', en: 'Execution phases and gates' },
    pagamentos: { pt: 'Pagamentos e PCI', en: 'Payments and PCI' },
    editais: { pt: 'Editais e captação', en: 'Grant calls and fundraising' },
    eventos: { pt: 'Eventos para fazer rede', en: 'Events for networking' },
    orcamento: { pt: 'Orçamento', en: 'Budget' },
    passos: { pt: 'Próximos passos', en: 'Next steps' },
    mudar: { pt: 'O que pode mudar este plano', en: 'What can change this plan' },
    decisoes: { pt: 'Decisões que são do founder', en: 'Decisions that belong to the founder' },
  },
  aba: {
    fases: { pt: 'Fases', en: 'Phases' },
    okrs: { pt: 'OKRs', en: 'OKRs' },
    validacao: { pt: 'Validação', en: 'Validation' },
    mercado: { pt: 'Mercado', en: 'Market' },
    jornada: { pt: 'Como ajuda', en: 'How it helps' },
    squad: { pt: 'Squad', en: 'Squad' },
    editais: { pt: 'Editais', en: 'Grant calls' },
    eventos: { pt: 'Eventos', en: 'Events' },
    pagamentos: { pt: 'Pagamentos', en: 'Payments' },
    orcamento: { pt: 'Orçamento', en: 'Budget' },
    passos: { pt: 'Próximos passos', en: 'Next steps' },
  },
  situacaoKr: {
    feito: { pt: 'Feito', en: 'Done' },
    andamento: { pt: 'Em andamento', en: 'In progress' },
    a_fazer: { pt: 'A fazer', en: 'To do' },
    founder: { pt: 'Depende do founder', en: 'Needs the founder' },
  },
  situacaoEdital: {
    aberto: { pt: 'Aberto', en: 'Open' },
    continuo: { pt: 'Fluxo contínuo', en: 'Rolling' },
    aguardando: { pt: 'Aguardando edital', en: 'Awaiting the call' },
    fechando: { pt: 'Fecha nesta semana', en: 'Closes this week' },
    encerrado: { pt: 'Encerrado', en: 'Closed' },
    confirmar: { pt: 'Confirmar na fonte', en: 'Confirm at the source' },
  },
  proponente: {
    empresa: { pt: 'Empresa', en: 'Company' },
    osc: { pt: 'Organização social', en: 'Social organization' },
    universidade: { pt: 'Universidade', en: 'University' },
    pessoa: { pt: 'Pessoa física', en: 'Individual' },
    ambiente: { pt: 'Parque ou incubadora', en: 'Park or incubator' },
  },
  situacaoPasso: {
    pendente: { pt: 'Pendente', en: 'Pending' },
    andamento: { pt: 'Em andamento', en: 'In progress' },
    feito: { pt: 'Feito', en: 'Done' },
  },
  uf: {
    BR: { pt: 'Nacional', en: 'National' },
  },
  situacaoNivel: {
    feito: { pt: 'Feito', en: 'Done' },
    proximo: { pt: 'Próximo passo', en: 'Next step' },
  },
  situacaoEtapa: {
    demo: { pt: 'Na demonstração', en: 'On the demo' },
    parte: { pt: 'Em parte na demonstração', en: 'Partly on the demo' },
    depois: { pt: 'Ainda não', en: 'Not yet' },
  },
  // Validação do protótipo
  regua: { pt: 'Onde o protótipo está na régua', en: 'Where the prototype sits on the yardstick' },
  nivel: { pt: 'Nível', en: 'Level' },
  oQueE: { pt: 'O que é', en: 'What it is' },
  aqui: { pt: 'Aqui', en: 'Here' },
  comoFazer: { pt: 'Como fazer, passo a passo', en: 'How to do it, step by step' },
  sai: { pt: 'O que sai', en: 'What comes out' },
  tarefas: { pt: 'O que cada público faz na demonstração', en: 'What each audience does on the demo' },
  publico: { pt: 'Público', en: 'Audience' },
  tarefa: { pt: 'Tarefa', en: 'Task' },
  tela: { pt: 'Tela', en: 'Screen' },
  criterios: { pt: 'O que conta como validado', en: 'What counts as validated' },
  criterio: { pt: 'Critério', en: 'Criterion' },
  meta: { pt: 'Meta de partida', en: 'Starting target' },
  provas: { pt: 'Prova que fica', en: 'Proof to keep' },
  cuidados: { pt: 'Cuidados', en: 'Watch out for' },
  calendario: { pt: 'Calendário da validação', en: 'Validation calendar' },
  // Mercado
  porQueImporta: { pt: 'Por que importa', en: 'Why it matters' },
  tresAnos: { pt: 'Três anos em números', en: 'Three years in numbers' },
  indicador: { pt: 'Indicador', en: 'Indicator' },
  leitura: { pt: 'Leitura', en: 'Reading' },
  oQueSaiu: { pt: 'O que saiu', en: 'What came out' },
  oQueSignifica: { pt: 'O que significa', en: 'What it means' },
  estado: { pt: 'Estado', en: 'State' },
  organizacoes: { pt: 'Organizações', en: 'Organizations' },
  porMil: { pt: 'Por mil habitantes', en: 'Per thousand inhabitants' },
  repasses: { pt: 'Repasses de {ano}, em R$ milhões', en: 'Transfers in {ano}, R$ million' },
  conferidoEm: { pt: 'Conferido em', en: 'Checked on' },
  naoMedido: { pt: 'O que ainda não está medido', en: 'What is not measured yet' },
  fontes: { pt: 'Fontes', en: 'Sources' },
  // Jornada do edital
  tipos: { pt: 'Tipos de edital', en: 'Kinds of grant call' },
  tipo: { pt: 'Tipo', en: 'Kind' },
  caminho: { pt: 'O caminho, etapa por etapa', en: 'The path, stage by stage' },
  pedem: { pt: 'O que pedem', en: 'What they ask for' },
  trava: { pt: 'Onde trava', en: 'Where it gets stuck' },
  ajuda: { pt: 'Como {oNome} ajuda', en: 'How {nome} helps' },
  fase: { pt: 'Fase', en: 'Phase' },
  porta: { pt: 'Porta', en: 'Gate' },
  faseAtual: { pt: 'Fase atual', en: 'Current phase' },
  proximaPorta: { pt: 'Próxima porta', en: 'Next gate' },
  atualizado: { pt: 'Atualizado em', en: 'Updated on' },
  feito: { pt: 'Feito', en: 'Done' },
  comoConferir: { pt: 'Como conferir', en: 'How to check' },
  papel: { pt: 'Papel', en: 'Role' },
  cuida: { pt: 'Cuida de', en: 'Looks after' },
  passa: { pt: 'Só passa adiante quando', en: 'Only hands over when' },
  entrega: { pt: 'Entrega', en: 'Delivers' },
  entregas: { pt: 'Entregas', en: 'Deliverables' },
  skills: { pt: 'Skills', en: 'Skills' },
  skill: { pt: 'Skill', en: 'Skill' },
  quando: { pt: 'Quando carregar', en: 'When to load' },
  gente: { pt: 'Gente de verdade', en: 'Real people' },
  quem: { pt: 'Quem', en: 'Who' },
  oQue: { pt: 'O que faz', en: 'What they do' },
  edital: { pt: 'Edital', en: 'Call' },
  onde: { pt: 'Onde', en: 'Where' },
  valor: { pt: 'Valor', en: 'Amount' },
  prazo: { pt: 'Prazo', en: 'Deadline' },
  situacao: { pt: 'Situação', en: 'Status' },
  fonte: { pt: 'Fonte', en: 'Source' },
  conferido: { pt: 'conferido em', en: 'checked on' },
  conferirDeNovo: { pt: 'conferir de novo', en: 'check again' },
  semData: { pt: 'Sem data', en: 'No date' },
  todaSemana: { pt: 'Toda semana', en: 'Every week' },
  ondeProcurar: { pt: 'Onde procurar toda semana', en: 'Where to look every week' },
  regras: { pt: 'As quatro regras', en: 'The four rules' },
  desenho: { pt: 'Desenho', en: 'Design' },
  como: { pt: 'Como funciona', en: 'How it works' },
  dinheiro: { pt: 'O dinheiro', en: 'The money' },
  veredito: { pt: 'Quando usar', en: 'When to use' },
  radar: { pt: 'O que acompanhar', en: 'What to watch' },
  documento: { pt: 'Arquitetura completa', en: 'Full architecture (in Portuguese)' },
  teto: { pt: 'Teto por fonte', en: 'Ceiling per source' },
  fonteDoDinheiro: { pt: 'Fonte', en: 'Source' },
  linha: { pt: 'Linha de custo', en: 'Cost line' },
  aCotar: { pt: 'A cotar', en: 'To be quoted' },
  paga: { pt: 'Quem pode pagar', en: 'Who can pay' },
  acao: { pt: 'Ação', en: 'Action' },
  dono: { pt: 'Dono', en: 'Owner' },
  se: { pt: 'Se acontecer', en: 'If this happens' },
  muda: { pt: 'O que muda', en: 'What changes' },
  founder: { pt: 'Founder', en: 'Founder' },
  quemAssina: { pt: 'Quem assina', en: 'Who signs' },
  veiculos: { pt: 'Quem assina a proposta', en: 'Who signs the proposal' },
  acessa: { pt: 'O que acessa', en: 'What it can access' },
  cuidado: { pt: 'Cuidado', en: 'Watch out' },
  quandoEvento: { pt: 'Quando', en: 'When' },
  evento: { pt: 'Evento', en: 'Event' },
  porQue: { pt: 'Por que ir', en: 'Why go' },
  dataNaoAnunciada: { pt: 'data não anunciada', en: 'date not announced' },
  prazos: { pt: 'Prazos', en: 'Deadlines' },
  hoje: { pt: 'Atualizado', en: 'Updated' },
  atual: { pt: 'Atual', en: 'Current' },
  imprimir: { pt: 'Imprimir ou salvar em PDF', en: 'Print or save as PDF' },
  pular: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  linhaDoTempo: { pt: 'Linha do tempo de dezembro de 2026 a dezembro de 2027', en: 'Timeline from December 2026 to December 2027' },
  rodape: {
    pt: 'Gerado de roadmap/roadmap.json. Para mudar, edite o arquivo e rode npm run roadmap.',
    en: 'Generated from roadmap/roadmap.json. To change it, edit the file and run npm run roadmap.',
  },
  repositorio: { pt: 'Repositório', en: 'Repository' },
} as const;

/** Nome do dono de uma ação: o founder ou um papel da squad. */
export function nomeDoDono(dados: Dados, id: string): Bi {
  if (id === 'founder') return ROTULOS.founder;
  const papel = dados.squad.papeis.find((p: Dados) => p.id === id);
  if (!papel) throw new Error(`Dono sem ficha na squad: ${id}`);
  return papel.nome;
}

export function indiceDaFase(dados: Dados, id: string): number {
  const i = dados.fases.findIndex((f: Dados) => f.id === id);
  if (i < 0) throw new Error(`Fase desconhecida: ${id}`);
  return i;
}
