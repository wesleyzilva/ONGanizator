// Identidade do produto: o nome, os textos que levam o nome e o tema visual.
//
// Este é o único arquivo onde o nome do produto é escrito. As telas importam MARCA
// e nunca escrevem o nome à mão. As cores e fontes de cada tema ficam em
// design/temas.json. Ver Arquitetura-Design.md.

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
};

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

/** Identidade pronta para as telas: o nome e o nome já combinado com artigo e preposição. */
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

export function montarMarca(identidade: Identidade): Marca {
  const f = identidade.genero === 'f';
  const { nome } = identidade;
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
export const MARCA: Marca = montarMarca(IDENTIDADES[resolverIdentidade(process.env.NEXT_PUBLIC_IDENTIDADE)]);
