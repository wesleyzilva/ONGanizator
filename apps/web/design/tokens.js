// Tokens de design: transforma temas.json em variáveis CSS e no mapa que o Tailwind usa.
//
// Fonte única: ./temas.json (cores, fontes e raios de cada tema).
// Este arquivo só converte; nenhum valor de cor, fonte ou raio é escrito aqui.
//
//   temas.json ──> variáveis CSS (--cor-brand-600, --fonte-titulo, --raio-xl…)
//              └─> classes do Tailwind (bg-brand-600, text-gray-500, rounded-xl…)
//
// O tema em uso é escolhido pelo atributo data-tema em <html> (ver src/app/layout.tsx).
// Como as classes apontam para variáveis, nenhuma página muda quando o tema muda.

const temas = require('./temas.json');

/** Tema que vale quando a página não informa nenhum (e modelo de estrutura para os demais). */
const TEMA_PADRAO = 'atual';

const HEX = /^#[0-9a-f]{6}$/;

/** '#16a34a' -> '22 163 74' (formato que o Tailwind precisa para aplicar transparência). */
function hexParaCanais(hex) {
  if (!HEX.test(hex)) throw new Error(`Cor inválida: "${hex}". Use hexadecimal de 6 dígitos em minúsculas, ex.: #16a34a.`);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
}

/** Luminância relativa (WCAG 2.x). */
function luminancia(hex) {
  const canais = hexParaCanais(hex)
    .split(' ')
    .map((n) => Number(n) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * canais[0] + 0.7152 * canais[1] + 0.0722 * canais[2];
}

/** Razão de contraste entre duas cores (WCAG 2.x): de 1 (iguais) a 21 (preto e branco). */
function contraste(hexA, hexB) {
  const [clara, escura] = [luminancia(hexA), luminancia(hexB)].sort((a, b) => b - a);
  return (clara + 0.05) / (escura + 0.05);
}

/** Caminhos de todos os tokens de um tema, ex.: 'cores.brand.600', 'fontes.titulo'. */
function caminhosDoTema(tema) {
  const caminhos = [];
  for (const [escala, passos] of Object.entries(tema.cores)) {
    for (const passo of Object.keys(passos)) caminhos.push(`cores.${escala}.${passo}`);
  }
  for (const papel of Object.keys(tema.fontes)) caminhos.push(`fontes.${papel}`);
  for (const nome of Object.keys(tema.raios)) caminhos.push(`raios.${nome}`);
  return caminhos.sort();
}

/**
 * Confere a estrutura de temas.json. Lança erro (e derruba o build) se algum tema
 * estiver incompleto: um token faltando viraria uma cor ou fonte errada na tela, sem aviso.
 */
function validarTemas(todos = temas) {
  const modelo = todos[TEMA_PADRAO];
  if (!modelo) throw new Error(`temas.json precisa do tema "${TEMA_PADRAO}".`);
  const esperado = caminhosDoTema(modelo);

  for (const [id, tema] of Object.entries(todos)) {
    if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`Nome de tema inválido: "${id}". Use minúsculas, números e hífen.`);
    for (const campo of ['rotulo', 'ideia', 'cores', 'fontes', 'raios']) {
      if (!tema[campo]) throw new Error(`Tema "${id}": falta "${campo}".`);
    }
    const atual = caminhosDoTema(tema);
    const faltando = esperado.filter((c) => !atual.includes(c));
    const sobrando = atual.filter((c) => !esperado.includes(c));
    if (faltando.length) throw new Error(`Tema "${id}": faltam tokens: ${faltando.join(', ')}.`);
    if (sobrando.length) throw new Error(`Tema "${id}": tokens que o tema "${TEMA_PADRAO}" não tem: ${sobrando.join(', ')}.`);
    for (const passos of Object.values(tema.cores)) Object.values(passos).forEach(hexParaCanais);
  }
  return todos;
}

/** Variáveis CSS de um tema: { '--cor-brand-600': '22 163 74', '--fonte-titulo': '…', '--raio-xl': '0.75rem' }. */
function variaveisDoTema(tema) {
  const vars = {};
  for (const [escala, passos] of Object.entries(tema.cores)) {
    for (const [passo, hex] of Object.entries(passos)) vars[`--cor-${escala}-${passo}`] = hexParaCanais(hex);
  }
  for (const [papel, familia] of Object.entries(tema.fontes)) vars[`--fonte-${papel}`] = familia;
  for (const [nome, valor] of Object.entries(tema.raios)) vars[`--raio-${nome}`] = valor;
  return vars;
}

/** Regras CSS com as variáveis de cada tema, para o addBase do Tailwind. */
function cssDosTemas(todos = temas) {
  const css = {};
  for (const [id, tema] of Object.entries(todos)) {
    const seletor = id === TEMA_PADRAO ? `:root, [data-tema="${id}"]` : `[data-tema="${id}"]`;
    css[seletor] = variaveisDoTema(tema);
  }
  return css;
}

/** Cores para theme.extend.colors do Tailwind: cada classe aponta para a variável do tema. */
function coresTailwind(todos = temas) {
  const cores = {};
  for (const [escala, passos] of Object.entries(todos[TEMA_PADRAO].cores)) {
    cores[escala] = {};
    for (const passo of Object.keys(passos)) {
      cores[escala][passo] = `rgb(var(--cor-${escala}-${passo}) / <alpha-value>)`;
    }
  }
  return cores;
}

/** Raios para theme.extend.borderRadius ("padrao" é o rounded sem sufixo). */
function raiosTailwind(todos = temas) {
  const raios = {};
  for (const nome of Object.keys(todos[TEMA_PADRAO].raios)) {
    raios[nome === 'padrao' ? 'DEFAULT' : nome] = `var(--raio-${nome})`;
  }
  return raios;
}

/** Famílias para theme.extend.fontFamily: classes font-titulo e font-texto. */
function fontesTailwind(todos = temas) {
  const fontes = {};
  for (const papel of Object.keys(todos[TEMA_PADRAO].fontes)) fontes[papel] = [`var(--fonte-${papel})`];
  return fontes;
}

module.exports = {
  temas,
  TEMA_PADRAO,
  hexParaCanais,
  luminancia,
  contraste,
  caminhosDoTema,
  validarTemas,
  variaveisDoTema,
  cssDosTemas,
  coresTailwind,
  raiosTailwind,
  fontesTailwind,
};
