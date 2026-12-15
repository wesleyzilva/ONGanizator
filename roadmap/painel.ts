// Painel operacional em um arquivo HTML só, gerado de roadmap/roadmap.json.
// Abre do disco, tem abas, troca de idioma e imprime inteiro. Cores, fontes e raios vêm do tema do produto.

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  type Bi,
  type Contexto,
  type Dados,
  type Idioma,
  IDIOMAS,
  RAIZ,
  REPO,
  ROTULOS,
  SITE,
  acoesDoTema,
  conferenciaVencida,
  eventosEmOrdem,
  fmtData,
  fmtDiaMes,
  fmtQuando,
  indiceDaFase,
  marcos,
  nomeDoDono,
  nomeDoMes,
  periodo,
  preencher,
  quandoDoEvento,
} from './base';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const tokens = require('../apps/web/design/tokens.js');

const R = ROTULOS;
const PRIMEIRO_MES = { ano: 2026, mes: 12 };
const TOTAL_DE_MESES = 13;

const esc = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Link e código em Markdown viram HTML. Caminho do repositório vira link para o GitHub. */
function inline(texto: string): string {
  return esc(texto)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_tudo, rotulo: string, destino: string) => {
      const href = /^https?:/.test(destino) ? destino : `${REPO}/blob/main/${destino}`;
      return `<a href="${href}">${rotulo}</a>`;
    })
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function fontes(tema: Dados): string {
  const blocos: string[] = [];
  const vistas = new Set<string>();
  for (const pilha of Object.values(tema.fontes) as string[]) {
    const familia = pilha.split(',')[0].trim().replace(/^'|'$/g, '');
    if (vistas.has(familia) || !familia.endsWith(' Variable')) continue;
    vistas.add(familia);
    const pacote = familia.replace(/ Variable$/, '').toLowerCase().replace(/ /g, '-');
    const arquivo = join(RAIZ, 'node_modules', '@fontsource-variable', pacote, 'files', `${pacote}-latin-wght-normal.woff2`);
    if (!existsSync(arquivo)) throw new Error(`Fonte do tema não instalada: ${arquivo}`);
    const dados = readFileSync(arquivo).toString('base64');
    blocos.push(
      `@font-face{font-family:'${familia}';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,${dados}) format('woff2')}`,
    );
  }
  return blocos.join('\n');
}

const CSS = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--papel);color:var(--tinta);font-family:var(--fonte-texto);font-size:16px;line-height:1.55}
h1,h2,h3,h4,h5{font-family:var(--fonte-titulo);line-height:1.2;margin:0;letter-spacing:-.01em}
p{margin:0}
a{color:var(--marca-forte);text-underline-offset:2px}
a:hover{color:var(--tinta)}
code{font-family:inherit;font-size:.94em;background:var(--cinza-1);border-radius:var(--raio-padrao);padding:.05em .35em}
:focus-visible{outline:2px solid var(--destaque-forte);outline-offset:2px;border-radius:var(--raio-padrao)}
html[data-idioma="pt"] [lang="en"],html[data-idioma="en"] [lang="pt"]{display:none !important}
.pular{position:absolute;left:-999px;top:0;background:var(--tinta);color:#fff;padding:.5rem .75rem}
.pular:focus{left:.5rem;top:.5rem;z-index:5}
.largura{max-width:1120px;margin:0 auto;padding:0 1.25rem}

.topo{padding:1.75rem 0 1.25rem;display:grid;grid-template-columns:1fr auto;gap:1rem 2rem;align-items:start}
.marca{display:flex;align-items:center;gap:.75rem}
.simbolo{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:var(--raio-lg);background:var(--marca);color:#fff;font-family:var(--fonte-titulo);font-weight:700;font-size:1.1rem;flex:none}
.produto{font-family:var(--fonte-titulo);font-weight:600;color:var(--marca-forte);font-size:.95rem}
h1{font-size:clamp(1.6rem,1.2rem + 1.6vw,2.15rem);font-weight:700}
.resumo{grid-column:1;color:var(--tinta-2);max-width:62ch;font-size:1.05rem}
.acoes{grid-column:2;grid-row:1;display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.idiomas{display:flex;border:1px solid var(--linha-forte);border-radius:var(--raio-lg);overflow:hidden;background:#fff}
.idiomas button{border:0;background:transparent;font:inherit;font-size:.9rem;padding:.4rem .75rem;color:var(--tinta-2);cursor:pointer}
.idiomas button[aria-pressed="true"]{background:var(--marca);color:#fff}
.botao{border:1px solid var(--linha-forte);background:#fff;border-radius:var(--raio-lg);font:inherit;font-size:.9rem;padding:.4rem .8rem;color:var(--tinta);cursor:pointer}
.botao:hover{border-color:var(--marca)}
.estado{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:.5rem 2.5rem;margin:.25rem 0 0;padding:0}
.estado div{min-width:9rem}
.estado dt{font-size:.82rem;color:var(--tinta-2)}
.estado dd{margin:0;font-family:var(--fonte-titulo);font-weight:600;font-size:1.05rem}

.faixa{background:#fff;border:1px solid var(--linha);border-radius:var(--raio-xl);padding:1rem 1.1rem 1.1rem}
.faixa-rolagem{overflow-x:auto;padding-bottom:.25rem}
.faixa-grade{min-width:760px;position:relative}
.faixa-meses,.faixa-fases{display:grid;grid-template-columns:repeat(${TOTAL_DE_MESES},1fr)}
.faixa-meses span{font-size:.78rem;color:var(--tinta-2);padding:0 0 .35rem .3rem;border-left:1px solid var(--linha)}
.faixa-fases{position:relative;z-index:1}
.faixa-fase{margin:0 2px;padding:.35rem .55rem;min-height:2.7rem;display:flex;align-items:center;border-radius:var(--raio-padrao);background:var(--marca-suave-2);color:var(--marca-escura);font-size:.82rem;font-weight:600;line-height:1.2}
.faixa-fase.atual{background:var(--marca);color:#fff}
.faixa-marcos{position:relative;z-index:1;height:1.5rem;margin-top:.5rem;border-top:1px solid var(--linha)}
.marco{position:absolute;top:.3rem;width:.7rem;height:.7rem;margin-left:-.35rem}
.marco.de-edital{background:var(--destaque);transform:rotate(45deg);border-radius:1px}
.marco.de-porta{border:2px solid var(--marca);border-radius:50%;background:#fff}
.marco.de-hoje{top:auto;bottom:0;width:0;height:100%;margin-left:0;border-left:2px dashed var(--tinta);z-index:0}
.prazos{list-style:none;margin:.9rem 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(15.5rem,1fr));gap:.3rem 1.5rem;font-size:.9rem}
.prazos li{display:flex;gap:.55rem;align-items:baseline}
.prazos time{font-weight:700;font-variant-numeric:tabular-nums;min-width:3.4rem}
.prazos .ponto{flex:none;width:.55rem;height:.55rem;align-self:center}
.prazos .ponto.de-edital{background:var(--destaque);transform:rotate(45deg)}
.prazos .ponto.de-porta{border:2px solid var(--marca);border-radius:50%}
.legenda{display:flex;flex-wrap:wrap;gap:.25rem 1.25rem;font-size:.8rem;color:var(--tinta-2);margin-top:.7rem}
.legenda span{display:inline-flex;align-items:center;gap:.4rem}
.legenda i{display:inline-block;width:.55rem;height:.55rem}
.legenda i.de-edital{background:var(--destaque);transform:rotate(45deg)}
.legenda i.de-porta{border:2px solid var(--marca);border-radius:50%}
.legenda i.de-hoje{width:0;height:.9rem;border-left:2px dashed var(--tinta)}

.abas{display:flex;gap:.25rem;overflow-x:auto;border-bottom:1px solid var(--linha-forte);margin-top:1.5rem}
.abas button{border:0;background:transparent;font:inherit;font-family:var(--fonte-titulo);font-weight:600;font-size:.96rem;color:var(--tinta-2);padding:.65rem .68rem;border-bottom:3px solid transparent;margin-bottom:-1px;cursor:pointer;white-space:nowrap}
.abas button:hover{color:var(--tinta)}
.abas button[aria-selected="true"]{color:var(--marca-forte);border-bottom-color:var(--marca)}

.aba{padding:1.5rem 0 .5rem}
.com-abas .aba[hidden]{display:none}
.aba>h2{font-size:1.45rem;margin-bottom:.6rem}
.aba h3{font-size:1.1rem;font-weight:600;margin:1.75rem 0 .5rem}
.aba h4{font-size:1rem;font-weight:600}
.aba p{max-width:75ch}
.aba p+p{margin-top:.6rem}
.nota{color:var(--tinta-2);max-width:75ch}
.aviso{border-left:3px solid var(--destaque);background:var(--destaque-suave);padding:.6rem .9rem;border-radius:0 var(--raio-padrao) var(--raio-padrao) 0;max-width:80ch;margin:.9rem 0}
.rolagem{overflow-x:auto}
table{width:100%;border-collapse:collapse;margin:.6rem 0 0;font-size:.95rem}
th{text-align:left;font-weight:600;font-size:.82rem;color:var(--tinta-2);padding:.4rem .75rem .4rem 0;border-bottom:1px solid var(--linha-forte);vertical-align:bottom}
td{padding:.6rem .75rem .6rem 0;border-bottom:1px solid var(--linha);vertical-align:top}
td:last-child,th:last-child{padding-right:0}
td.num,td.data{white-space:nowrap;font-variant-numeric:tabular-nums}
ul.lista,ol.lista{margin:.5rem 0 0;padding-left:1.2rem;max-width:78ch}
ul.lista li,ol.lista li{margin:.25rem 0}

.chip{display:inline-block;font-size:.8rem;font-weight:600;line-height:1.3;padding:.15rem .5rem;border-radius:var(--raio-padrao);border:1px solid transparent;white-space:nowrap}
.chip.feito,.chip.aberto{background:var(--marca-suave);color:var(--marca-escura)}
.chip.andamento,.chip.fechando{background:var(--destaque-suave-2);color:var(--destaque-escura)}
.chip.a_fazer,.chip.continuo,.chip.pendente{background:var(--cinza-1);color:var(--tinta-2)}
.chip.founder{background:#fff;border-color:var(--destaque-forte);color:var(--destaque-escura)}
.chip.aguardando,.chip.encerrado,.chip.confirmar{background:#fff;border-color:var(--linha-forte);color:var(--tinta-2)}
.chip.assina{background:var(--cinza-1);color:var(--tinta);font-weight:500}
.chip.uf{background:#fff;border-color:var(--linha-forte);color:var(--tinta-2);font-weight:500}
.chip.atual{background:var(--marca);color:#fff}

.fase{background:#fff;border:1px solid var(--linha);border-radius:var(--raio-xl);padding:1.1rem 1.25rem;margin-top:1rem}
.fase.atual{border-color:var(--marca);border-width:2px}
.fase header{display:flex;flex-wrap:wrap;align-items:baseline;gap:.4rem .9rem}
.fase header h3{margin:0;font-size:1.15rem}
.fase header .quando{color:var(--tinta-2);font-size:.92rem}
.fase .objetivo{margin-top:.4rem}
.fase-corpo{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:.5rem 2rem;margin-top:.8rem}
.fase-corpo h4{font-size:.82rem;font-family:var(--fonte-texto);color:var(--tinta-2);font-weight:600;margin-bottom:.2rem}
.papeis{margin:0;display:grid;grid-template-columns:auto 1fr;gap:.25rem .9rem;font-size:.94rem}
.papeis dt{font-weight:600}
.papeis dd{margin:0}
.porta{margin-top:.9rem;padding-top:.75rem;border-top:1px dashed var(--linha-forte);display:flex;gap:.75rem;align-items:baseline}
.porta strong{white-space:nowrap}

.objetivo-okr{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:.5rem 2rem;padding:1rem 0;border-top:1px solid var(--linha)}
.objetivo-okr h4{font-size:1.05rem}
.objetivo-okr .id{display:inline-block;font-family:var(--fonte-titulo);font-weight:700;color:var(--marca-forte);margin-right:.4rem}
.objetivo-okr p{color:var(--tinta-2);margin-top:.25rem;font-size:.95rem}
.krs{list-style:none;margin:0;padding:0}
.krs li{display:grid;grid-template-columns:2.6rem 1fr auto;gap:.6rem;align-items:baseline;padding:.3rem 0}
.krs li+li{border-top:1px solid var(--linha)}
.krs .kr{font-weight:700;font-size:.85rem;color:var(--tinta-2)}

.revezamento{list-style:none;margin:1rem 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.75rem;counter-reset:papel}
.revezamento li{background:#fff;border:1px solid var(--linha);border-radius:var(--raio-xl);padding:.9rem 1rem;position:relative}
.revezamento li+li::before{content:"";position:absolute;left:-.62rem;top:1.45rem;width:.5rem;height:.5rem;border-top:2px solid var(--marca);border-right:2px solid var(--marca);transform:rotate(45deg)}
.revezamento h3{margin:0 0 .35rem;font-size:1.05rem;color:var(--marca-forte)}
.revezamento p{font-size:.92rem}
.revezamento .passa{margin-top:.6rem;padding-top:.5rem;border-top:1px dashed var(--linha-forte);font-size:.86rem;color:var(--tinta-2)}
.duas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 2.5rem}

.grupo-editais{margin-top:1.6rem}
.edital{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr) minmax(0,3fr);gap:.3rem 1.5rem;padding:.9rem 0;border-top:1px solid var(--linha)}
.edital h4{font-size:1.02rem}
.edital .orgao{color:var(--tinta-2);font-size:.9rem;margin-top:.1rem}
.edital .assinam{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.4rem}
.edital .valor{font-size:.95rem}
.edital .quando{font-size:.95rem;display:flex;flex-direction:column;gap:.3rem;align-items:flex-start}
.edital .quando time{font-weight:700;font-variant-numeric:tabular-nums}
.edital .obs{grid-column:1 / -1;color:var(--tinta-2);font-size:.93rem;max-width:95ch}
.edital .obs .fonte{white-space:nowrap}
.vias{margin:.6rem 0 0;padding-left:1.3rem;max-width:85ch}
.vias li{margin:.5rem 0}

.regua{list-style:none;margin:.9rem 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--niveis),minmax(0,1fr));gap:.6rem}
.regua li{background:#fff;border:1px solid var(--linha);border-radius:var(--raio-xl);padding:.8rem .9rem;display:flex;flex-direction:column;gap:.3rem}
.regua li.nivel-feito{background:var(--marca-suave);border-color:var(--marca-suave-2)}
.regua li.nivel-proximo{border:2px solid var(--marca)}
.regua li.nivel-feito .chip{background:#fff}
.regua .trl{font-family:var(--fonte-titulo);font-weight:700;color:var(--marca-forte);font-size:.88rem}
.regua h4{font-size:.98rem}
.regua p{font-size:.9rem;color:var(--tinta-2)}
.regua .chip{align-self:flex-start;margin-top:auto}
.passos{list-style:none;margin:.6rem 0 0;padding:0;counter-reset:passo}
.passos li{counter-increment:passo;display:grid;grid-template-columns:1.6rem minmax(0,7fr) minmax(0,4fr);gap:.2rem 1.25rem;padding:.8rem 0;border-top:1px solid var(--linha)}
.passos li::before{content:counter(passo);font-family:var(--fonte-titulo);font-weight:700;color:var(--marca-forte);font-size:1.05rem;line-height:1.3}
.passos h4{font-size:1.02rem}
.passos p{font-size:.95rem;margin-top:.15rem}
.passos .sai{font-size:.9rem;color:var(--tinta-2);display:flex;flex-direction:column;gap:.35rem;align-items:flex-start}
.porques{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.9rem;margin-top:.8rem}
.porque{background:#fff;border:1px solid var(--linha);border-radius:var(--raio-xl);padding:1rem 1.1rem;display:flex;flex-direction:column;gap:.6rem}
.porque h4{font-size:1.08rem;color:var(--marca-forte)}
.porque p{font-size:.95rem}
.porque ul{margin:0;padding-left:1.1rem;font-size:.92rem}
.porque li{margin:.35rem 0}
.porque .ajuda{margin-top:auto;padding-top:.65rem;border-top:1px dashed var(--linha-forte)}
.fonte-menor{font-size:.82rem;color:var(--tinta-2);margin-top:.15rem}
table.serie td:first-child{min-width:13rem}
table.serie td.valor{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}
table.serie td.parcial{min-width:11rem}
table.serie td.sem{color:var(--tinta-2);font-size:.9rem}
.etapas{list-style:none;margin:.6rem 0 0;padding:0;counter-reset:etapa}
.etapa{counter-increment:etapa;padding:1rem 0;border-top:1px solid var(--linha)}
.etapa header{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .6rem}
.etapa header h4{font-size:1.08rem;margin-right:.3rem}
.etapa header h4::before{content:counter(etapa) ". ";color:var(--marca-forte)}
.etapa-corpo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem 1.5rem;margin-top:.6rem}
.etapa-corpo h5{font-family:var(--fonte-texto);font-size:.82rem;font-weight:600;color:var(--tinta-2);letter-spacing:0;margin-bottom:.15rem}
.etapa-corpo p{font-size:.95rem}
.etapa-corpo .como-ajuda{background:var(--marca-suave);border-radius:var(--raio-lg);padding:.6rem .8rem;margin:-.1rem 0}
.etapa-corpo .como-ajuda h5{color:var(--marca-escura)}
a.chip.modulo{background:#fff;border-color:var(--marca);color:var(--marca-forte);text-decoration:none;font-weight:500}
a.chip.modulo:hover{background:var(--marca-suave)}
.chip.demo{background:var(--marca-suave);color:var(--marca-escura)}
.chip.parte{background:var(--destaque-suave-2);color:var(--destaque-escura)}
.chip.depois{background:var(--cinza-1);color:var(--tinta-2)}
.chip.proximo{background:var(--marca);color:#fff}

.desenhos tr.recomendado td{background:var(--marca-suave)}
.desenhos tr.recomendado td:first-child{box-shadow:inset 3px 0 0 var(--marca);padding-left:.75rem}
.rodape{margin:2.5rem 0 2rem;padding-top:1rem;border-top:1px solid var(--linha);color:var(--tinta-2);font-size:.86rem;display:flex;flex-wrap:wrap;gap:.3rem 1.5rem;justify-content:space-between}

@media (max-width:860px){
  .topo{grid-template-columns:1fr}
  .acoes{grid-column:1;grid-row:auto;justify-content:flex-start}
  .fase-corpo,.objetivo-okr,.duas,.regua,.porques,.etapa-corpo{grid-template-columns:1fr}
  .passos li{grid-template-columns:1.6rem minmax(0,1fr)}
  .passos .sai{grid-column:2}
  .revezamento{grid-template-columns:1fr}
  .revezamento li+li::before{left:1.2rem;top:-.55rem;transform:rotate(135deg)}
  .edital{grid-template-columns:1fr}
  .krs li{grid-template-columns:2.4rem 1fr}
  .krs li .chip{grid-column:2;justify-self:start}
  .porta{flex-direction:column;gap:.15rem}
}
@media print{
  @page{margin:14mm}
  body{background:#fff;font-size:10pt}
  .acoes,.abas,.pular{display:none !important}
  .aba,.com-abas .aba[hidden]{display:block !important;padding-top:.8rem}
  .faixa-rolagem{overflow:visible}
  .faixa-grade{min-width:0}
  .edital,.objetivo-okr,.revezamento li,tr,.fase-corpo>div,.regua li,.passos li,.porque,.etapa{break-inside:avoid}
  .fase-corpo{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}
  .objetivo-okr{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}
  .duas{grid-template-columns:repeat(2,minmax(0,1fr))}
  .porques,.etapa-corpo{grid-template-columns:repeat(3,minmax(0,1fr))}
  .passos li{grid-template-columns:1.6rem minmax(0,7fr) minmax(0,4fr)}
  .passos .sai{grid-column:auto}
  table.serie td:first-child,table.serie td.parcial{min-width:0}
  table.serie td.valor{white-space:normal}
  h2,h3,h4,.fase header{break-after:avoid}
  .porta{break-before:avoid}
  a{color:inherit;text-decoration:none}
  .largura{max-width:none;padding:0}
}
@media (prefers-reduced-motion:no-preference){
  .abas button{transition:color .15s,border-color .15s}
}
`;

const JS = `
(function(){
  var html=document.documentElement;
  var CHAVE='painel-idioma';
  function idiomaInicial(){
    var q=new URLSearchParams(location.search).get('lang');
    if(q==='pt'||q==='en')return q;
    try{var s=localStorage.getItem(CHAVE);if(s==='pt'||s==='en')return s;}catch(e){}
    return /\\/en\\//.test(location.pathname)?'en':'pt';
  }
  function aplicarIdioma(idioma,guardar){
    html.setAttribute('data-idioma',idioma);
    html.lang=idioma==='en'?'en':'pt-BR';
    document.title=html.getAttribute('data-titulo-'+idioma);
    document.querySelectorAll('.idiomas button').forEach(function(b){
      b.setAttribute('aria-pressed',String(b.getAttribute('data-idioma')===idioma));
    });
    document.querySelectorAll('[data-rotulo-pt]').forEach(function(el){
      el.setAttribute('aria-label',el.getAttribute('data-rotulo-'+idioma));
    });
    if(guardar){try{localStorage.setItem(CHAVE,idioma);}catch(e){}}
  }
  document.querySelectorAll('.idiomas button').forEach(function(b){
    b.addEventListener('click',function(){aplicarIdioma(b.getAttribute('data-idioma'),true);});
  });
  aplicarIdioma(idiomaInicial(),false);

  var botoes=[].slice.call(document.querySelectorAll('.abas button'));
  var paineis=[].slice.call(document.querySelectorAll('.aba'));
  function mostrar(id,focar){
    var achou=false;
    botoes.forEach(function(b){
      var ativo=b.getAttribute('data-aba')===id;
      if(ativo)achou=true;
      b.setAttribute('aria-selected',String(ativo));
      b.tabIndex=ativo?0:-1;
      if(ativo&&focar)b.focus();
    });
    if(!achou)return false;
    paineis.forEach(function(p){p.hidden=p.id!=='aba-'+id;});
    return true;
  }
  // Dentro de uma prévia isolada (moldura sem endereço próprio) o navegador recusa mexer no endereço: a aba troca do mesmo jeito.
  function guardarAba(id){try{history.replaceState(null,'','#'+id);}catch(e){}}
  html.classList.add('com-abas');
  botoes.forEach(function(b,i){
    b.addEventListener('click',function(){
      mostrar(b.getAttribute('data-aba'),false);
      guardarAba(b.getAttribute('data-aba'));
    });
    b.addEventListener('keydown',function(e){
      var passo=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(!passo)return;
      e.preventDefault();
      var alvo=botoes[(i+passo+botoes.length)%botoes.length];
      mostrar(alvo.getAttribute('data-aba'),true);
      guardarAba(alvo.getAttribute('data-aba'));
    });
  });
  function daHash(){return mostrar(location.hash.replace('#',''),false);}
  if(!daHash())mostrar(botoes[0].getAttribute('data-aba'),false);
  window.addEventListener('hashchange',daHash);
  var imprimir=document.getElementById('imprimir');
  if(imprimir)imprimir.addEventListener('click',function(){window.print();});
})();
`;

export function gerarPainel(dados: Dados, ctx: Contexto): string {
  const tema = tokens.temas[ctx.marca.tema];
  const variaveis = Object.entries(tokens.variaveisDoTema(tema) as Record<string, string>)
    .map(([nome, valor]) => `${nome}:${valor}`)
    .join(';');

  /** O mesmo texto nos dois idiomas; o CSS mostra um só. */
  const bi = (texto: Bi) => IDIOMAS.map((i) => `<span lang="${i}">${inline(preencher(texto[i], ctx))}</span>`).join('');
  const biFn = (fn: (idioma: Idioma) => string) => IDIOMAS.map((i) => `<span lang="${i}">${esc(fn(i))}</span>`).join('');
  const chip = (classe: string, texto: Bi) => `<span class="chip ${classe}">${bi(texto)}</span>`;
  const tabela = (classe: string, cabecalho: Bi[], linhas: string[]) =>
    `<div class="rolagem"><table${classe ? ` class="${classe}"` : ''}><thead><tr>${cabecalho.map((c) => `<th scope="col">${bi(c)}</th>`).join('')}</tr></thead><tbody>${linhas.join('')}</tbody></table></div>`;
  const dono = (id: string) => bi(nomeDoDono(dados, id));

  const faseAtual = dados.fases[indiceDaFase(dados, dados.fase_atual)];
  const numeroDaFaseAtual = indiceDaFase(dados, dados.fase_atual) + 1;

  // Linha do tempo: 13 meses, fases como barras e prazos como marcas
  const posicao = (iso: string) => {
    const [ano, mes, dia] = iso.split('-').map(Number);
    const indice = (ano - PRIMEIRO_MES.ano) * 12 + (mes - PRIMEIRO_MES.mes);
    const diasNoMes = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
    return (((indice + (dia - 1) / diasNoMes) / TOTAL_DE_MESES) * 100).toFixed(2);
  };
  const colunaDoMes = (anoMes: string) => {
    const [ano, mes] = anoMes.split('-').map(Number);
    return (ano - PRIMEIRO_MES.ano) * 12 + (mes - PRIMEIRO_MES.mes) + 1;
  };
  const meses = Array.from({ length: TOTAL_DE_MESES }, (_, i) => (PRIMEIRO_MES.mes - 1 + i) % 12);
  const todosOsMarcos = marcos(dados);

  const faixa = `
<section class="faixa" aria-label="${esc(R.linhaDoTempo.pt)}" data-rotulo-pt="${esc(R.linhaDoTempo.pt)}" data-rotulo-en="${esc(R.linhaDoTempo.en)}">
  <div class="faixa-rolagem" tabindex="0">
    <div class="faixa-grade">
      <div class="faixa-meses" aria-hidden="true">${meses.map((m) => `<span>${biFn((i) => nomeDoMes(m, i))}</span>`).join('')}</div>
      <div class="faixa-fases">${dados.fases
        .map((fase: Dados, i: number) => {
          const inicio = colunaDoMes(fase.inicio);
          const fim = colunaDoMes(fase.fim);
          return `<div class="faixa-fase${fase.id === dados.fase_atual ? ' atual' : ''}" style="grid-column:${inicio} / span ${fim - inicio + 1}"><span>${i + 1}. ${bi(fase.nome)}</span></div>`;
        })
        .join('')}</div>
      <div class="faixa-marcos" aria-hidden="true">${todosOsMarcos.map((m) => `<span class="marco de-${m.tipo}" style="left:${posicao(m.data)}%"></span>`).join('')}</div>
      <span class="marco de-hoje" aria-hidden="true" style="left:${posicao(dados.atualizado_em)}%"></span>
    </div>
  </div>
  <div class="legenda" aria-hidden="true"><span><i class="de-edital"></i>${bi({ pt: 'Prazo de edital', en: 'Grant call deadline' })}</span><span><i class="de-porta"></i>${bi({ pt: 'Porta de fase', en: 'Phase gate' })}</span><span><i class="de-hoje"></i>${bi(R.hoje)} ${biFn((i) => fmtData(dados.atualizado_em, i))}</span></div>
  <ol class="prazos">${todosOsMarcos
    .map((m) => `<li><span class="ponto de-${m.tipo}" aria-hidden="true"></span><time datetime="${m.data}">${biFn((i) => fmtDiaMes(m.data, i))}</time><span>${bi(m.rotulo)}</span></li>`)
    .join('')}</ol>
</section>`;

  // Aba: fases
  const abaFases = `
<h2>${bi(R.secao.fases)}</h2>
<p class="aviso">${bi(dados.aviso)}</p>
${dados.fases
  .map((fase: Dados, i: number) => {
    const atual = fase.id === dados.fase_atual;
    return `<article class="fase${atual ? ' atual' : ''}">
  <header><h3>${bi(R.fase)} ${i + 1}. ${bi(fase.nome)}</h3><span class="quando">${biFn((idioma) => periodo(fase, idioma))}</span>${atual ? chip('atual', R.atual) : ''}</header>
  <p class="objetivo">${bi(fase.objetivo)}</p>
  <div class="fase-corpo">
    <div><h4>${bi(R.entregas)}</h4><ul class="lista">${fase.entregas.map((e: Bi) => `<li>${bi(e)}</li>`).join('')}</ul></div>
    <div><h4>Squad</h4><dl class="papeis">${dados.squad.papeis.map((p: Dados) => `<dt>${bi(p.nome)}</dt><dd>${bi(fase.papeis[p.id])}</dd>`).join('')}</dl></div>
  </div>
  <p class="porta"><strong>${bi(R.porta)} <time datetime="${fase.porta.data}">${biFn((idioma) => fmtData(fase.porta.data, idioma))}</time></strong><span>${bi(fase.porta.texto)}</span></p>
</article>`;
  })
  .join('')}
<h3>${bi(R.secao.onde)}</h3>
${tabela('', [R.feito, R.comoConferir], dados.onde_estamos.linhas.map((l: Dados) => `<tr><td>${bi(l.feito)}</td><td>${bi(l.conferir)}</td></tr>`))}
<p class="nota" style="margin-top:.7rem">${bi(dados.onde_estamos.ainda_exemplo)}</p>`;

  // Aba: OKRs
  const abaOkrs = `
<h2>${bi(R.secao.okrs)}</h2>
${dados.okrs
  .map(
    (bloco: Dados) => `<h3>${bi(bloco.titulo)}</h3>
<p class="nota">${bi(bloco.nota)}</p>
${bloco.objetivos
  .map(
    (o: Dados) => `<div class="objetivo-okr">
  <div><h4><span class="id">${o.id}</span>${bi(o.tema)}</h4><p>${bi(o.objetivo)}</p></div>
  <ul class="krs">${o.krs
    .map((kr: Dados, i: number) => `<li><span class="kr">KR${i + 1}</span><span>${bi(kr.texto)}</span>${chip(kr.situacao, R.situacaoKr[kr.situacao as keyof typeof R.situacaoKr])}</li>`)
    .join('')}</ul>
</div>`,
  )
  .join('')}`,
  )
  .join('')}`;

  const fonteLink = (f: { rotulo: string; url: string }) => `<a href="${esc(f.url)}">${esc(f.rotulo)}</a>`;
  const telaLink = (onde: Dados) => `<a class="chip modulo" href="${SITE}${onde.rota}">${bi(onde.nome)}</a>`;
  const lista = (itens: Bi[]) => `<ul class="lista">${itens.map((item) => `<li>${bi(item)}</li>`).join('')}</ul>`;
  const conferido = (iso: string) => `${bi(R.conferido)} ${biFn((i) => fmtData(iso, i))}`;

  // Aba: validação do protótipo
  const validacao = dados.validacao;
  const abaValidacao = `
<h2>${bi(R.secao.validacao)}</h2>
<p>${bi(validacao.resumo)}</p>
<p>${bi(validacao.por_que)}</p>
<h3>${bi(R.regua)}</h3>
<ol class="regua" style="--niveis:${validacao.escala.niveis.length}">${validacao.escala.niveis
    .map((nivel: Dados) => {
      const situacao =
        nivel.situacao === 'fase'
          ? `<span class="chip a_fazer">${bi(R.fase)} ${indiceDaFase(dados, nivel.fase) + 1}</span>`
          : chip(nivel.situacao, R.situacaoNivel[nivel.situacao as keyof typeof R.situacaoNivel]);
      return `<li class="nivel-${nivel.situacao}"><span class="trl">TRL ${nivel.trl}</span><h4>${bi(nivel.nome)}</h4><p>${bi(nivel.aqui)}</p>${situacao}</li>`;
    })
    .join('')}</ol>
<p class="nota" style="margin-top:.7rem">${bi(validacao.escala.nota)} ${bi(R.fontes)}: ${validacao.escala.fontes.map(fonteLink).join(', ')}, ${conferido(validacao.escala.conferido_em)}.</p>
<h3>${bi(R.comoFazer)}</h3>
<ol class="passos">${validacao.passos
    .map(
      (passo: Dados) =>
        `<li><div><h4>${bi(passo.titulo)}</h4><p>${bi(passo.como)}</p></div><div class="sai"><span>${bi(R.sai)}: ${bi(passo.saida)}</span><span class="chip assina">${dono(passo.dono)}</span></div></li>`,
    )
    .join('')}</ol>
<h3>${bi(R.tarefas)}</h3>
${tabela(
  '',
  [R.publico, R.tarefa, R.tela],
  validacao.tarefas.map((tarefa: Dados) => `<tr><td>${bi(tarefa.publico)}</td><td>${bi(tarefa.tarefa)}</td><td>${telaLink(tarefa)}</td></tr>`),
)}
<h3>${bi(R.criterios)}</h3>
<p class="aviso">${bi(validacao.criterios.nota)}</p>
${tabela(
  '',
  [R.criterio, R.meta],
  validacao.criterios.itens.map((item: Dados) => `<tr><td>${bi(item.criterio)}</td><td><strong>${bi(item.meta)}</strong></td></tr>`),
)}
<div class="duas">
  <div><h3>${bi(R.provas)}</h3>${lista(validacao.provas)}</div>
  <div><h3>${bi(R.cuidados)}</h3>${lista(validacao.cuidados)}</div>
</div>
<h3>${bi(R.calendario)}</h3>
${tabela(
  '',
  [R.prazo, R.acao, R.dono],
  acoesDoTema(dados, 'validacao').map(
    (item: Dados) => `<tr><td class="data"><time datetime="${item.prazo}">${biFn((i) => fmtData(item.prazo, i))}</time></td><td>${bi(item.acao)}</td><td>${dono(item.dono)}</td></tr>`,
  ),
)}`;

  // Aba: por que importa e tamanho do mercado
  const mercado = dados.mercado;
  const ehNumero = (valor: Bi) => /^(R\$ )?\d/.test(valor.pt);
  const abaMercado = `
<h2>${bi(R.secao.mercado)}</h2>
<p>${bi(mercado.resumo)}</p>
<h3>${bi(R.porQueImporta)}</h3>
<div class="porques">${mercado.porque
    .map(
      (bloco: Dados) =>
        `<article class="porque"><h4>${bi(bloco.para)}</h4><p>${bi(bloco.argumento)}</p><ul>${bloco.fatos
          .map((fato: Dados) => `<li>${bi(fato.texto)}<div class="fonte-menor">${fonteLink(fato.fonte)}</div></li>`)
          .join('')}</ul><p class="ajuda">${bi(bloco.ajuda)}</p></article>`,
    )
    .join('')}</div>
<h3>${bi(R.tresAnos)}</h3>
${tabela(
  'serie',
  [R.indicador, ...mercado.serie.anos.map((ano: string) => (ano === '2026' ? mercado.serie.rotulo_2026 : { pt: ano, en: ano })), R.leitura],
  mercado.serie.linhas.map(
    (linha: Dados) =>
      `<tr><td><strong>${bi(linha.indicador)}</strong><div class="fonte-menor">${fonteLink(linha.fonte)}, ${conferido(linha.conferido_em)}</div></td>${mercado.serie.anos
        .map((ano: string) => `<td class="${ano === '2026' ? 'parcial' : ehNumero(linha.valores[ano]) ? 'valor' : 'sem'}">${bi(linha.valores[ano])}</td>`)
        .join('')}<td>${bi(linha.leitura)}</td></tr>`,
  ),
)}
<p class="aviso">${bi(mercado.serie.nota)}</p>
<h3>${bi(mercado.seis_meses.titulo)}</h3>
${tabela(
  '',
  [R.quandoEvento, R.oQueSaiu, R.oQueSignifica],
  mercado.seis_meses.itens.map(
    (item: Dados) =>
      `<tr><td class="data">${biFn((i) => fmtQuando(item.quando, i))}</td><td>${bi(item.fato)}<div class="fonte-menor">${fonteLink(item.fonte)}</div></td><td>${bi(item.leitura)}</td></tr>`,
  ),
)}
<h3>${bi(mercado.regras.titulo)}</h3>
<ul class="lista">${mercado.regras.itens.map((item: Dados) => `<li>${bi(item.texto)}<div class="fonte-menor">${fonteLink(item.fonte)}</div></li>`).join('')}</ul>
<h3>${bi(mercado.regiao.titulo)}</h3>
${tabela(
  '',
  [R.estado, R.organizacoes, R.porMil, ...mercado.regiao.anos.map((ano: string) => ({ pt: R.repasses.pt.replace('{ano}', ano), en: R.repasses.en.replace('{ano}', ano) }))],
  mercado.regiao.linhas.map(
    (linha: Dados) =>
      `<tr><td><strong>${bi(linha.lugar)}</strong></td><td class="num">${bi(linha.organizacoes)}</td><td class="num">${bi(linha.por_mil)}</td>${mercado.regiao.anos
        .map((ano: string) => `<td class="num">${bi(linha.repasses[ano])}</td>`)
        .join('')}</tr>`,
  ),
)}
<p class="nota" style="margin-top:.7rem">${bi(mercado.regiao.nota)} ${bi(R.fontes)}: ${mercado.regiao.fontes.map(fonteLink).join(', ')}, ${conferido(mercado.regiao.conferido_em)}.</p>
<h3>${bi(R.naoMedido)}</h3>
${lista(mercado.nao_medido)}`;

  // Aba: como funciona um edital e onde o produto entra
  const jornada = dados.jornada_edital;
  const abaJornada = `
<h2>${bi(R.secao.jornada)}</h2>
<p>${bi(jornada.resumo)}</p>
<h3>${bi(R.tipos)}</h3>
${tabela(
  '',
  [R.tipo, R.como],
  jornada.tipos.map((tipo: Dados) => `<tr><td><strong>${bi(tipo.tipo)}</strong></td><td>${bi(tipo.como)}<div class="fonte-menor">${fonteLink(tipo.fonte)}</div></td></tr>`),
)}
<h3>${bi(R.caminho)}</h3>
<p class="nota">${bi(jornada.nota)}</p>
<ol class="etapas">${jornada.etapas
    .map(
      (etapa: Dados) => `<li class="etapa">
  <header><h4>${bi(etapa.etapa)}</h4>${chip(etapa.situacao, R.situacaoEtapa[etapa.situacao as keyof typeof R.situacaoEtapa])}${etapa.onde.map(telaLink).join('')}</header>
  <div class="etapa-corpo">
    <div><h5>${bi(R.pedem)}</h5><p>${bi(etapa.pedem)}</p>${etapa.fonte ? `<div class="fonte-menor">${fonteLink(etapa.fonte)}</div>` : ''}</div>
    <div><h5>${bi(R.trava)}</h5><p>${bi(etapa.trava)}</p></div>
    <div class="como-ajuda"><h5>${bi(R.ajuda)}</h5><p>${bi(etapa.ajuda)}</p></div>
  </div>
</li>`,
    )
    .join('')}</ol>
<p class="aviso">${bi(jornada.ainda_nao)}</p>
<p class="nota">${bi(R.conferidoEm)} ${biFn((i) => fmtData(jornada.conferido_em, i))}.</p>`;

  // Aba: squad
  const abaSquad = `
<h2>${bi(R.secao.squad)}</h2>
<p>${bi(dados.squad.intro)}</p>
<ol class="revezamento">${dados.squad.papeis
    .map((p: Dados) => `<li><h3><a href="${REPO}/blob/main/squad/${p.id}.md">${bi(p.nome)}</a></h3><p>${bi(p.cuida)}</p><p class="passa">${bi(R.passa)}: ${bi(p.porta)}</p></li>`)
    .join('')}</ol>
<div class="duas">
  <div><h3>${bi(R.skills)}</h3>${tabela('', [R.skill, R.quando], dados.squad.skills.map((s: Dados) => `<tr><td><a href="${REPO}/blob/main/squad/skills/${s.id}.md">${bi(s.nome)}</a></td><td>${bi(s.quando)}</td></tr>`))}</div>
  <div><h3>${bi(R.gente)}</h3>${tabela('', [R.quem, R.oQue], dados.squad.gente.map((g: Dados) => `<tr><td>${bi(g.quem)}</td><td>${bi(g.o_que)}</td></tr>`))}</div>
</div>`;

  // Aba: editais
  const abaEditais = `
<h2>${bi(R.secao.editais)}</h2>
<p>${bi(dados.editais.intro)}</p>
<h3>${bi(R.veiculos)}</h3>
${tabela('', [R.quemAssina, R.acessa, R.cuidado], dados.editais.veiculos.map((v: Dados) => `<tr><td><strong>${bi(v.quem)}</strong></td><td>${bi(v.acessa)}</td><td>${bi(v.cuidado)}</td></tr>`))}
${dados.editais.grupos
  .map(
    (grupo: Dados) => `<section class="grupo-editais"><h3>${bi(grupo.nome)}</h3>
${grupo.itens
  .map((item: Dados) => {
    const uf = item.uf in R.uf ? bi(R.uf[item.uf as keyof typeof R.uf]) : esc(item.uf);
    const vencida = conferenciaVencida(dados, item.conferido_em) ? ` <strong>${bi(R.conferirDeNovo)}</strong>` : '';
    const prazos = item.prazos.length
      ? item.prazos.map((p: Dados) => `<span><time datetime="${p.data}">${biFn((i) => fmtData(p.data, i))}</time>${p.etapa ? ` ${bi(p.etapa)}` : ''}</span>`).join('')
      : `<span>${bi(R.semData)}</span>`;
    return `<article class="edital">
  <div><h4>${esc(item.nome)}</h4><p class="orgao">${esc(item.orgao)} <span class="chip uf">${uf}</span></p><p class="assinam">${item.proponente.map((p: keyof typeof R.proponente) => chip('assina', R.proponente[p])).join('')}</p></div>
  <p class="valor">${bi(item.valor)}</p>
  <div class="quando">${prazos}${chip(item.situacao, R.situacaoEdital[item.situacao as keyof typeof R.situacaoEdital])}</div>
  <p class="obs">${bi(item.nota)} <span class="fonte">${bi(R.fonte)}: <a href="${esc(item.fonte.url)}">${esc(item.fonte.rotulo)}</a>,</span> ${bi(R.conferido)} ${biFn((i) => fmtData(item.conferido_em, i))}.${vencida}</p>
</article>`;
  })
  .join('')}</section>`,
  )
  .join('')}
<h3>${bi(dados.editais.alunos.titulo)}</h3>
<ol class="vias">${dados.editais.alunos.vias
    .map((v: Dados) => `<li><strong>${bi(v.via)}.</strong> ${bi(v.como)}${v.fonte ? ` ${bi(R.fonte)}: <a href="${esc(v.fonte.url)}">${esc(v.fonte.rotulo)}</a>.` : ''}</li>`)
    .join('')}</ol>
<p class="aviso">${bi(dados.editais.alunos.ordem)}</p>
<p class="nota">${bi(R.ondeProcurar)}: ${dados.editais.agregadores.map((a: Dados) => `<a href="${esc(a.url)}">${esc(a.nome)}</a>`).join(', ')}.</p>`;

  // Aba: eventos
  const abaEventos = `
<h2>${bi(R.secao.eventos)}</h2>
<p>${bi(dados.eventos.intro)}</p>
${tabela(
  '',
  [R.quandoEvento, R.evento, R.onde, R.porQue],
  eventosEmOrdem(dados).map(
    (e: Dados) => `<tr><td class="data">${biFn((i) => quandoDoEvento(e, i))}</td><td><strong>${esc(e.nome)}</strong></td><td>${esc(e.local)}</td><td>${bi(e.por_que)} <a href="${esc(e.fonte.url)}">${bi(R.fonte)}</a></td></tr>`,
  ),
)}
<h3>${bi(dados.eventos.rede.titulo)}</h3>
<ul class="lista">${dados.eventos.rede.itens.map((item: Bi) => `<li>${bi(item)}</li>`).join('')}</ul>`;

  // Aba: pagamentos
  const abaPagamentos = `
<h2>${bi(R.secao.pagamentos)}</h2>
<p>${bi(dados.pagamentos.resumo)}</p>
<h3>${bi(R.regras)}</h3>
<ol class="lista">${dados.pagamentos.regras.map((r: Bi) => `<li>${bi(r)}</li>`).join('')}</ol>
<h3>${bi({ pt: 'Três desenhos', en: 'Three designs' })}</h3>
${tabela(
  'desenhos',
  [R.desenho, R.como, R.dinheiro, R.veredito],
  dados.pagamentos.desenhos.map(
    (d: Dados, i: number) => `<tr${i === 1 ? ' class="recomendado"' : ''}><td><strong>${bi(d.nome)}</strong></td><td>${bi(d.como)}</td><td>${bi(d.dinheiro)}</td><td>${bi(d.veredito)}</td></tr>`,
  ),
)}
<h3>${bi(R.radar)}</h3>
<ul class="lista">${dados.pagamentos.radar.map((r: Dados) => `<li>${bi(r.texto)} <a href="${esc(r.fonte)}">${bi(R.fonte)}</a></li>`).join('')}</ul>
<p class="aviso">${bi(dados.pagamentos.aviso)}</p>
<p>${bi(R.documento)}: <a href="${REPO}/blob/main/${dados.pagamentos.documento}"><code>${esc(dados.pagamentos.documento)}</code></a></p>`;

  // Aba: orçamento
  const abaOrcamento = `
<h2>${bi(R.secao.orcamento)}</h2>
<p class="aviso">${bi(dados.orcamento.nota)}</p>
<h3>${bi(R.teto)}</h3>
${tabela('', [R.fonteDoDinheiro, R.teto], dados.orcamento.tetos.map((teto: Dados) => `<tr><td>${bi(teto.fonte)}</td><td class="num">${bi(teto.valor)}</td></tr>`))}
<h3>${bi(R.linha)}</h3>
${tabela(
  '',
  [R.linha, R.fase, R.papel, R.valor, R.paga],
  dados.orcamento.linhas.map(
    (linha: Dados) => `<tr><td>${bi(linha.item)}</td><td class="num">${indiceDaFase(dados, linha.fase) + 1}</td><td>${dono(linha.papel ?? 'founder')}</td><td>${chip('a_fazer', R.aCotar)}</td><td>${bi(linha.paga)}</td></tr>`,
  ),
)}`;

  // Aba: próximos passos
  const abaPassos = `
<h2>${bi(R.secao.passos)}</h2>
${dados.proximos_passos
  .map((grupo: Dados) => {
    const comPrazo = grupo.coluna === 'prazo';
    return `<h3>${bi(grupo.titulo)}</h3>
${tabela(
  '',
  [R.acao, R.dono, comPrazo ? R.prazo : R.situacao],
  grupo.itens.map((item: Dados) => {
    const ultima = comPrazo
      ? item.prazo
        ? `<td class="data"><time datetime="${item.prazo}">${biFn((i) => fmtData(item.prazo, i))}</time></td>`
        : `<td class="data">${bi(R.todaSemana)}</td>`
      : `<td>${chip(item.situacao === 'pendente' ? 'founder' : item.situacao, R.situacaoPasso[item.situacao as keyof typeof R.situacaoPasso])}</td>`;
    return `<tr><td>${bi(item.acao)}</td><td>${dono(item.dono)}</td>${ultima}</tr>`;
  }),
)}`;
  })
  .join('')}
<h3>${bi(R.secao.decisoes)}</h3>
<ul class="lista">${dados.decisoes_founder.map((d: Bi) => `<li>${bi(d)}</li>`).join('')}</ul>
<h3>${bi(R.secao.mudar)}</h3>
${tabela('', [R.se, R.muda], dados.pode_mudar.map((m: Dados) => `<tr><td>${bi(m.se)}</td><td>${bi(m.muda)}</td></tr>`))}`;

  const abas: { id: keyof typeof R.aba; html: string }[] = [
    { id: 'fases', html: abaFases },
    { id: 'okrs', html: abaOkrs },
    { id: 'validacao', html: abaValidacao },
    { id: 'mercado', html: abaMercado },
    { id: 'jornada', html: abaJornada },
    { id: 'squad', html: abaSquad },
    { id: 'editais', html: abaEditais },
    { id: 'eventos', html: abaEventos },
    { id: 'pagamentos', html: abaPagamentos },
    { id: 'orcamento', html: abaOrcamento },
    { id: 'passos', html: abaPassos },
  ];

  const titulo = (idioma: Idioma) => `${ctx.marca.nome}: ${preencher(dados.titulo[idioma], ctx)}`;

  return `<!DOCTYPE html>
<html lang="pt-BR" data-idioma="pt" data-titulo-pt="${esc(titulo('pt'))}" data-titulo-en="${esc(titulo('en'))}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo('pt'))}</title>
<meta name="description" content="${esc(preencher(dados.resumo.pt, ctx))}">
<!-- Arquivo gerado de roadmap/roadmap.json por roadmap/gerar.ts. Não edite à mão: rode npm run roadmap. -->
<style>
${fontes(tema)}
:root{${variaveis};
--tinta:rgb(var(--cor-gray-900));--tinta-2:rgb(var(--cor-gray-600));--papel:rgb(var(--cor-gray-50));
--linha:rgb(var(--cor-gray-200));--linha-forte:rgb(var(--cor-gray-300));--cinza-1:rgb(var(--cor-gray-100));
--marca:rgb(var(--cor-brand-600));--marca-forte:rgb(var(--cor-brand-700));--marca-escura:rgb(var(--cor-brand-800));
--marca-suave:rgb(var(--cor-brand-50));--marca-suave-2:rgb(var(--cor-brand-100));
--destaque:rgb(var(--cor-accent-500));--destaque-forte:rgb(var(--cor-accent-700));--destaque-escura:rgb(var(--cor-accent-800));
--destaque-suave:rgb(var(--cor-accent-50));--destaque-suave-2:rgb(var(--cor-accent-100))}
${CSS}</style>
</head>
<body>
<a class="pular" href="#conteudo">${bi(R.pular)}</a>
<div class="largura">
<header class="topo">
  <div>
    <div class="marca"><span class="simbolo" aria-hidden="true">${esc(ctx.marca.sigla)}</span><div><p class="produto">${esc(ctx.marca.nome)}</p><h1>${bi(dados.titulo)}</h1></div></div>
  </div>
  <div class="acoes">
    <div class="idiomas" role="group" aria-label="Idioma / Language"><button type="button" data-idioma="pt" aria-pressed="true">Português</button><button type="button" data-idioma="en" aria-pressed="false">English</button></div>
    <button type="button" class="botao" id="imprimir">${bi(R.imprimir)}</button>
  </div>
  <p class="resumo">${bi(dados.resumo)}</p>
  <dl class="estado">
    <div><dt>${bi(R.faseAtual)}</dt><dd>${numeroDaFaseAtual}. ${bi(faseAtual.nome)}</dd></div>
    <div><dt>${bi(R.proximaPorta)}</dt><dd><time datetime="${faseAtual.porta.data}">${biFn((i) => fmtData(faseAtual.porta.data, i))}</time></dd></div>
    <div><dt>${bi(R.atualizado)}</dt><dd><time datetime="${dados.atualizado_em}">${biFn((i) => fmtData(dados.atualizado_em, i))}</time></dd></div>
  </dl>
</header>
${faixa}
<nav class="abas" role="tablist" aria-label="${esc(R.secao.passos.pt)}" data-rotulo-pt="Seções do painel" data-rotulo-en="Panel sections">${abas
    .map((aba, i) => `<button type="button" role="tab" id="botao-${aba.id}" data-aba="${aba.id}" aria-controls="aba-${aba.id}" aria-selected="${i === 0}">${bi(R.aba[aba.id])}</button>`)
    .join('')}</nav>
<main id="conteudo">
${abas.map((aba) => `<section class="aba" id="aba-${aba.id}" role="tabpanel" aria-labelledby="botao-${aba.id}">${aba.html}\n</section>`).join('\n')}
</main>
<footer class="rodape"><span>${bi(R.rodape)}</span><a href="${REPO}">${bi(R.repositorio)}</a></footer>
</div>
<script>${JS}</script>
</body>
</html>
`;
}
