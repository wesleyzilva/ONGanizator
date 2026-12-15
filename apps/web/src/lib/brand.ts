// Identidade do produto: o nome, os textos que levam o nome e o tema visual.
//
// Este é o único arquivo onde o nome do produto é escrito. As telas importam MARCA
// e nunca escrevem o nome à mão. As cores e fontes de cada tema ficam em
// design/temas.json. Ver Arquitetura-Design.md.
//
// Os textos da identidade moram aqui nos dois idiomas: o português é a fonte e `en` é a tradução.

import { IDIOMA, type Idioma } from '../i18n';

/** Gênero gramatical do nome: decide "no/na", "ao/à", "pelo/pela". */
export type Genero = 'm' | 'f';

export interface Identidade {
  /** Nome do produto, como aparece nas telas. */
  nome: string;
  /** Letra do símbolo (o quadrado com a inicial no cabeçalho e no menu). */
  sigla: string;
  genero: Genero;
  /** Tema visual: uma chave de design/temas.json. */
  tema: string;
  /** Título da aba do navegador. */
  titulo: string;
  /** Descrição para buscadores e para o compartilhamento do link. */
  descricao: string;
  /** Linha pequena sob o nome, no cabeçalho. */
  assinatura: string;
  /** Frase grande da tela de entrada. Curta: cabe em três linhas. */
  chamada: string;
  /** Parágrafo da tela de entrada: o que é o produto, em palavras de gente. */
  apresentacao: string;
  /** Os mesmos textos em inglês, para o site em inglês. Sem eles, o site em inglês mostra o português. */
  en?: TextosDaIdentidade;
}

/** Os textos da identidade que mudam com o idioma. */
export interface TextosDaIdentidade {
  titulo: string;
  descricao: string;
  assinatura: string;
  chamada: string;
  apresentacao: string;
}

/**
 * Identidades disponíveis.
 * - "sinergia" é a publicada: nome escolhido pelo founder em 14/12/2026. Falta a pesquisa
 *   de marca no INPI e a de domínio.
 * - "atual" guarda a identidade anterior, para comparar ou voltar.
 * - "grace" é a outra direção avaliada.
 * Os textos das identidades novas são sugestão e esperam a revisão do founder.
 */
export const IDENTIDADES = {
  atual: {
    nome: 'ONGanizator',
    sigla: 'O',
    genero: 'm',
    tema: 'atual',
    titulo: 'ONGanizator — Plataforma de Impacto Social',
    descricao: 'Governança, captação e monitoramento de projetos de impacto social',
    assinatura: 'Navegação operacional',
    chamada: 'Impacto social com governança e transparência.',
    apresentacao:
      'O ONGanizator conecta organizações sociais, investidores e os profissionais que as apoiam, com projetos estruturados e prestação de contas auditável.',
    en: {
      titulo: 'ONGanizator — Social Impact Platform',
      descricao: 'Governance, fundraising and monitoring for social impact projects',
      assinatura: 'Operational navigation',
      chamada: 'Social impact with governance and transparency.',
      apresentacao:
        'ONGanizator connects social organizations, investors and the professionals who support them, with structured projects and auditable accountability.',
    },
  },
  sinergia: {
    nome: 'SinergIA',
    sigla: 'S',
    genero: 'f',
    tema: 'sinergia',
    titulo: 'SinergIA — impacto social feito em conjunto',
    descricao:
      'Organizações sociais, quem investe nelas e os profissionais que as apoiam, trabalhando com as mesmas informações.',
    assinatura: 'Feito em conjunto',
    chamada: 'Ninguém faz o bem sozinho.',
    apresentacao:
      'A SinergIA põe na mesma mesa as organizações sociais, quem investe nelas e os profissionais que as apoiam. Todos trabalham com as mesmas informações, do diagnóstico à prestação de contas.',
    en: {
      titulo: 'SinergIA — social impact made together',
      descricao:
        'Social organizations, the people who invest in them and the professionals who support them, working from the same information.',
      assinatura: 'Made together',
      chamada: 'No one does good alone.',
      apresentacao:
        'SinergIA brings to the same table social organizations, the people who invest in them and the professionals who support them. Everyone works from the same information, from diagnosis to accountability.',
    },
  },
  grace: {
    nome: 'Grace',
    sigla: 'G',
    genero: 'f',
    tema: 'grace',
    titulo: 'Grace — o bem feito com cuidado e às claras',
    descricao:
      'Um lugar para organizações sociais se organizarem, prestarem contas e encontrarem quem quer apoiar.',
    assinatura: 'Cuidar de quem cuida',
    chamada: 'Quem cuida dos outros merece ser bem cuidado.',
    apresentacao:
      'A Grace ajuda organizações sociais a se organizar, prestar contas e encontrar quem quer apoiar, com contadores e advogados por perto e tudo às claras para quem investe.',
    en: {
      titulo: 'Grace — good done with care and in the open',
      descricao: 'A place for social organizations to get organized, be accountable and find those who want to support them.',
      assinatura: 'Caring for those who care',
      chamada: 'Those who care for others deserve to be well cared for.',
      apresentacao:
        'Grace helps social organizations get organized, be accountable and find those who want to support them, with accountants and lawyers close by and everything in the open for those who invest.',
    },
  },
} satisfies Record<string, Identidade>;

export type IdIdentidade = keyof typeof IDENTIDADES;

/**
 * Apresentação do founder na tela de entrada, em primeira pessoa. Vale para qualquer identidade.
 * RASCUNHO: escrito a partir do que o founder contou sobre o projeto. Espera a revisão dele.
 */
export const CARTA_DO_FOUNDER = {
  paragrafos: [
    'Construo esta plataforma sozinho, com a IA como equipe.',
    'Acredito que a mesma tecnologia que hoje preocupa tanta gente pode devolver tempo a quem cuida dos outros e abrir trabalho digno para os profissionais que queiram servir a essas organizações. Ninguém precisa ficar para trás.',
  ],
  assinatura: 'Wesley',
  papel: 'founder',
  en: {
    paragrafos: [
      'I am building this platform on my own, with AI as my team.',
      'I believe the same technology that worries so many people today can give time back to those who care for others, and open up dignified work for the professionals who want to serve these organizations. No one needs to be left behind.',
    ],
    papel: 'founder',
  },
};

/** A apresentação do founder no idioma pedido. */
export function cartaDoFounder(idioma: Idioma = 'pt') {
  const { en, ...pt } = CARTA_DO_FOUNDER;
  return idioma === 'en' ? { ...pt, ...en } : pt;
}

/** A apresentação do founder neste build. É isto que a tela de entrada importa. */
export const CARTA = cartaDoFounder(IDIOMA);

/** Identidade do build. Trocar o nome do produto é mudar esta linha. */
export const IDENTIDADE_PADRAO: IdIdentidade = 'sinergia';

/**
 * Decide a identidade do build. A variável de ambiente NEXT_PUBLIC_IDENTIDADE serve
 * para gerar uma prévia de outra identidade sem editar código. Nome desconhecido
 * é erro: é melhor o build parar do que o site sair com a identidade errada.
 */
export function resolverIdentidade(pedido: string | undefined): IdIdentidade {
  const id = pedido?.trim() || IDENTIDADE_PADRAO;
  const conhecidas = Object.keys(IDENTIDADES);
  if (!conhecidas.includes(id)) {
    throw new Error(`Identidade desconhecida: "${id}". Use uma destas: ${conhecidas.join(', ')}.`);
  }
  return id as IdIdentidade;
}

/**
 * Identidade pronta para as telas: os textos no idioma do build, o nome e o nome já combinado
 * com artigo e preposição. Em inglês não há artigo: todas as formas são só o nome, e a frase
 * em inglês leva a própria preposição ("Welcome to {0}").
 */
export interface Marca extends Identidade {
  /** "o ONGanizator" · "a Grace" */
  oNome: string;
  /** "O ONGanizator" · "A Grace" (início de frase) */
  ONome: string;
  /** "no ONGanizator" · "na Grace" */
  noNome: string;
  /** "ao ONGanizator" · "à Grace" */
  aoNome: string;
  /** "pelo ONGanizator" · "pela Grace" */
  peloNome: string;
  /** "do ONGanizator" · "da Grace" */
  doNome: string;
}

export function montarMarca(identidade: Identidade, idioma: Idioma = 'pt'): Marca {
  const f = identidade.genero === 'f';
  const { nome } = identidade;
  if (idioma === 'en') {
    return { ...identidade, ...identidade.en, oNome: nome, ONome: nome, noNome: nome, aoNome: nome, peloNome: nome, doNome: nome };
  }
  return {
    ...identidade,
    oNome: `${f ? 'a' : 'o'} ${nome}`,
    ONome: `${f ? 'A' : 'O'} ${nome}`,
    noNome: `${f ? 'na' : 'no'} ${nome}`,
    aoNome: `${f ? 'à' : 'ao'} ${nome}`,
    peloNome: `${f ? 'pela' : 'pelo'} ${nome}`,
    doNome: `${f ? 'da' : 'do'} ${nome}`,
  };
}

/** A marca em uso neste build. É isto que as telas importam. */
export const MARCA: Marca = montarMarca(IDENTIDADES[resolverIdentidade(process.env.NEXT_PUBLIC_IDENTIDADE)], IDIOMA);
