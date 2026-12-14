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
  /** Linha pequena sob o nome, no menu lateral. */
  assinatura: string;
}

/**
 * Identidades disponíveis. "atual" é o que está publicado. As outras são propostas
 * para avaliar; os textos delas são sugestão e esperam a revisão do founder.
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
  },
  sinergy: {
    nome: 'Sinergy',
    sigla: 'S',
    genero: 'f',
    tema: 'sinergy',
    titulo: 'Sinergy — impacto social feito em conjunto',
    descricao:
      'Organizações sociais, quem investe nelas e os profissionais que as apoiam, trabalhando com as mesmas informações.',
    assinatura: 'Feito em conjunto',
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
  },
} satisfies Record<string, Identidade>;

export type IdIdentidade = keyof typeof IDENTIDADES;

/** Identidade publicada. Trocar o nome do produto é mudar esta linha. */
export const IDENTIDADE_PADRAO: IdIdentidade = 'atual';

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
