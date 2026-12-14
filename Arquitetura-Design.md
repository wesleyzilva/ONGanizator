# Arquitetura de design e plano de redesenho

Como o visual do produto está organizado, o que já mudou, tudo o que ainda dá para mudar e em que ordem.

Regra que guia o resto: **nome, cor e fonte mudam em um arquivo, não em dezenas de páginas.** Quem mantém o produto é uma pessoa só; trocar a identidade tem de ser uma linha, e um erro tem de aparecer no teste, não na tela.

## 1. Onde cada coisa mora

| O que | Arquivo | Para que serve |
|---|---|---|
| Nome, sigla, textos que levam o nome, tema | `apps/web/src/lib/brand.ts` | As telas importam `MARCA`. O nome não é escrito em nenhum outro lugar. |
| Cores, fontes e raios de cada tema | `apps/web/design/temas.json` | Fonte única dos tokens. Dados puros, sem código. |
| Conversão dos tokens | `apps/web/design/tokens.js` | Vira variáveis CSS (`--cor-brand-600`, `--fonte-titulo`, `--raio-xl`) e o mapa do Tailwind. Não tem valor nenhum escrito. |
| Fontes carregadas | `apps/web/src/app/fontes.ts` | Uma linha por família. Vêm do npm e são servidas pelo próprio site. |
| Guia visual | `/identidade` (menu Configuração) | Mostra as identidades lado a lado, lendo os dois arquivos acima. |
| Ícones do menu e dos perfis | `apps/web/src/lib/perspective.ts` | Ícones de traço (`lucide-react`), junto com os menus e permissões. |

Como funciona: as classes de sempre (`bg-brand-600`, `text-gray-500`, `rounded-xl`) apontam para variáveis CSS. O atributo `data-tema` em `<html>` escolhe qual tema preenche as variáveis. Por isso nenhuma página precisa ser editada quando o tema muda.

### Trocar a identidade publicada

Uma linha em `apps/web/src/lib/brand.ts`:

```ts
export const IDENTIDADE_PADRAO: IdIdentidade = 'atual'; // 'atual' | 'sinergy' | 'grace'
```

Para ver outra identidade sem editar código:

```bash
NEXT_PUBLIC_IDENTIDADE=grace npm run dev:web
```

### Criar um tema novo

1. Copie um bloco de `design/temas.json` e mude os valores.
2. Se usar fonte nova, instale o pacote `@fontsource-variable/...` e some uma linha em `src/app/fontes.ts`.
3. Crie a identidade em `lib/brand.ts` apontando para o tema.
4. Rode `npm test`.

### O que os testes seguram

- Todo tema tem todos os tokens. Tema incompleto derruba o teste e o build.
- As combinações de cor que as telas usam têm contraste de leitura (WCAG AA, 4,5 para 1).
- Toda fonte citada por um tema está instalada e carregada, e nenhuma é carregada sem uso.
- O nome do produto só aparece em `brand.ts`. Tela com o nome escrito à mão quebra o teste.
- O artigo acompanha o nome ("no ONGanizator", "na Grace").
- Identidade desconhecida em `NEXT_PUBLIC_IDENTIDADE` para o build, em vez de publicar a errada.

## 2. O que foi medido antes de mexer

| Item | Como estava |
|---|---|
| Nome do produto | Escrito à mão 16 vezes em 10 arquivos, com dois gêneros ("no ONGanizator" e "a ONGanizator") |
| Cor da marca | 368 classes `brand-*`, ligadas a um verde fixo |
| Neutros | 1.066 classes `gray-*` e 195 `slate-*`: dois cinzas diferentes sem regra de uso |
| Cores fixas | 603 classes em 14 famílias (green 160, red 98, blue 89, yellow 80, amber 39, purple 36, indigo 33, emerald 26 e outras) |
| Fonte | A do sistema, em uma linha dentro do `<body>` |
| Ícones | Emoji: 470 emojis e símbolos em 36 arquivos. `lucide-react` estava instalado e sem uso |
| Componentes | 5 arquivos em `components/`. A cor do botão principal escrita à mão 46 vezes, contra 4 usos da classe pronta; o rótulo do status do projeto definido em 3 lugares |
| Rótulos | 84 usos de texto em maiúsculas |
| Leitura | 4 combinações abaixo de 4,5 para 1: texto branco no botão verde (3,3), valor em verde sobre branco (3,3) e as duas legendas cinza (2,5) |
| Entrada | Um formulário, sem dizer o que é o produto |
| Marca | Aparecia duas vezes na mesma tela (cabeçalho e menu) |
| Foco do teclado | 6 variações de cor, uma delas em índigo |
| Link compartilhado | Sem favicon e sem imagem de prévia |

## 3. As três direções

Estão todas no código e aparecem lado a lado em `/identidade`.

| | Atual | Sinergy | Grace |
|---|---|---|---|
| Ideia | O que está no ar | Encontro das águas: o verde-água do Tapajós ao lado do ocre do Amazonas. Duas correntes diferentes que seguem juntas | Tinta azul sobre papel: o cobalto dos azulejos, o dourado da talha, o branco da cal. Uma carta escrita à mão |
| Marca | Verde `#16a34a` | Petróleo `#066c6e` | Cobalto `#2d4fb5` |
| Destaque | Âmbar `#f59e0b` | Ocre `#e59c30` | Dourado `#d5a335` |
| Fundo e texto | Cinza frio `#f9fafb` · `#111827` | Branco frio `#f7fbfb` · `#142425` | Papel `#fcfaf6` · tinta `#1b2133` |
| Títulos | Fonte do sistema | Bricolage Grotesque | Literata |
| Texto | Fonte do sistema | Hanken Grotesk | Figtree |
| Cantos | Padrão | Mais retos | Mais macios |
| Assinatura | Navegação operacional | Feito em conjunto | Cuidar de quem cuida |
| Chamada da entrada | Impacto social com governança e transparência. | Ninguém faz o bem sozinho. | Quem cuida dos outros merece ser bem cuidado. |
| Texto branco no botão | 3,3 para 1 | 6,2 para 1 | 7,2 para 1 |
| Legenda sobre cartão | 2,5 para 1 | 4,8 para 1 | 4,8 para 1 |

Por que essas fontes. Sinergy junta uma letra de título com traço de coisa feita à mão (Bricolage Grotesque) e uma letra de texto limpa para número e tabela (Hanken Grotesk): gente e informação. Grace usa uma letra de livro nos títulos (Literata) e uma sem serifa amigável no texto (Figtree): a carta e a planilha. As quatro têm licença aberta (OFL).

Os textos das direções novas (assinatura, chamada, apresentação) são sugestão. Estão em `lib/brand.ts` e esperam a sua revisão.

## 4. O que já mudou nesta branch

| Passo | O que mudou | Efeito no site com a identidade atual |
|---|---|---|
| 1 | Nome e tokens em um lugar só; entram Sinergy e Grace | Nenhum: 103 de 104 páginas idênticas pixel a pixel, no computador e no celular. A exceção é `/para-investidores`, onde "A/pela ONGanizator" virou "O/pelo ONGanizator" para o nome ter um gênero só |
| 2 | Menu, cabeçalho e painel com ícones de traço; marca uma vez só; rótulos sem maiúsculas; tela de entrada com apresentação; rótulo do status "Aprovado p/ Prospecção" | Muda a moldura, a entrada, o painel, `/projetos` e `/perfil`. O conteúdo das outras 99 páginas com menu não mudou |
| 3 | Guia visual em `/identidade` | Uma página nova no menu do Administrador |

Cada passo é um commit. Dá para levar só o passo 1 para a `main` sem mudar o que o visitante vê.

## 5. Tudo o que dá para mudar

| Item | Hoje | Sugestão | Onde muda | Tamanho |
|---|---|---|---|---|
| Nome | ONGanizator | Decidir (seção 7) | `brand.ts`, uma linha | Pequeno |
| Símbolo | Inicial em um quadrado | Símbolo próprio, depois do nome decidido | `MarcaSimbolo.tsx` | Médio, precisa de desenho |
| Cor da marca | Verde | Petróleo ou cobalto | `temas.json` | Feito |
| Cor de destaque | Não existia | Ocre ou dourado, para o que merece atenção | `temas.json` | Feito |
| Neutros | Dois cinzas frios | Um neutro por tema | `temas.json` | Feito |
| Fontes | Do sistema | Um par por direção | `temas.json`, `fontes.ts` | Feito |
| Cantos | Padrão | Mais retos ou mais macios | `temas.json` | Feito |
| Cores de estado | 603 classes fixas em 14 famílias | Quatro tokens (`sucesso`, `alerta`, `erro`, `info`) e fim da cor decorativa | `temas.json` e páginas | Grande |
| Ícones | Emoji: restam 436 em 31 arquivos | Ícones de traço em tudo. Emoji só onde é conteúdo, como a medalha do selo | Páginas | Médio |
| Componentes | Botão, cartão, etiqueta e campo escritos à mão | `Botao`, `Cartao`, `Etiqueta`, `Campo` em `components/ui`, e um só mapa de status | `components/ui` e páginas | Médio |
| Rótulos em maiúsculas | Restam 83 | Caixa normal | Páginas | Pequeno |
| Voz dos textos | De sistema | De gente (seção 6) | Páginas | Médio, com a sua revisão |
| Tela de entrada | Formulário | Apresentação, nota do founder e perfis | `login/page.tsx`, `brand.ts` | Feito, em rascunho |
| Página para investidores | Não existe. `/para-investidores` fala com quem financia projetos, não com quem investe na empresa | Página pública, sem login: a história em primeira pessoa, os números com fonte e o pedido | Rota nova | Médio |
| Link compartilhado | Sem favicon e sem imagem de prévia | Favicon e imagem com o símbolo e a chamada | `src/app` | Pequeno |
| Foco do teclado | 6 variações | Um anel de foco na cor da marca, igual em tudo | `globals.css` | Pequeno |
| White-label | Demonstração que não grava | Gravar as mesmas variáveis CSS por organização | `/configuracoes` e backend | Grande, depende de backend |
| Modo escuro | Não existe | Um tema a mais em `temas.json` | `temas.json` | Médio, só se fizer falta |
| Endereço | `/ONGanizator`, o nome do repositório, escrito em 3 lugares | Uma variável só; domínio próprio | `next.config.js`, `Shell.tsx` | Pequeno, depois do nome |
| Nomes técnicos | Pacote `@onganizator/shared`, chaves de sessão, e-mails de demonstração | Não precisam mudar: o visitante não vê | — | — |

## 6. Voz

Quatro regras:

1. Fala com gente. "Visão geral", não "Dashboard Executivo".
2. Diz o que a pessoa pode fazer ali, não como o sistema é feito.
3. Primeira pessoa só onde é o founder falando: a nota da entrada e a página para investidores.
4. Número vem com fonte e data. Sem número redondo de efeito.

Sugestões para os textos mais vistos:

| Onde | Hoje | Sugestão |
|---|---|---|
| Painel, título | Dashboard Executivo | Visão geral |
| Painel, subtítulo | Visão geral do ecossistema de impacto social | O que está acontecendo nas organizações e nos projetos |
| Painel, cartão | Top Projetos por Captação | Projetos que mais captaram |
| Painel, cartão | Ativamente cadastradas | cadastradas e ativas |
| Menu | Dashboard | Visão geral |
| Menu | Marketplace | Vitrine de projetos |
| Para investidores, título | Invista onde o impacto é mensurável e auditável | Apoie projetos que mostram o que fizeram com o seu apoio |
| Para investidores, selo acima do título | PLATAFORMA DE IMPACTO SOCIAL | Tirar: o título já diz |
| Onboarding | Bem-vindo ao ONGanizator! | Que bom que vocês chegaram. |

## 7. Nomes

Não sou advogado. A checagem abaixo foi busca na web e não substitui a pesquisa de marca no INPI nem a de domínio.

| Nome | O que carrega | Cuidado |
|---|---|---|
| DataSocIAl | Dado, social e IA na mesma palavra | Já existe a Datasocial, de publicidade. Difícil de falar e de digitar. Nome com "IA" embutido virou comum: um levantamento da BigDataCorp aponta alta de 857% nas empresas com "IA" ou termo parecido no nome entre 2023 e 2025 ([TI Inside](https://tiinside.com.br/25/09/2025/bigdatacorp-unifica-solucoes-de-inteligencia-artificial-na-plataforma-bigia/)) |
| Sinergy | A sinergia entre a informação e o mundo | Fica entre o português "sinergia" e o inglês "synergy": as pessoas erram ao digitar. Já é nome de software de gestão, de empresa de folha de pagamento e da Plataforma Sinergia da Unimed |
| Grace | Graça: o que se recebe e se passa adiante | Palavra e nome próprio muito comuns: difícil de registrar sozinha e de achar na busca. "De graça" em português é "gratuito" |

Na mesma linha, para pensar:

| Nome | Por quê | Cuidado |
|---|---|---|
| SinergIA | A palavra em português já termina em IA: junta Sinergy com a ideia de DataSocIAl e ninguém erra a grafia | "Sinergia" é muito usada |
| Grace com um complemento (Grace Social, Instituto Grace) | Mantém o nome de fé e ganha algo registrável | O complemento tem de ser escolhido com cuidado |
| Candeia | A luz que se põe no alto para todos verem: transparência, com raiz de fé e som brasileiro | É nome de artista e, no plural, de cidades |
| Mutirão | Todo mundo junto fazendo o que um só não faz | Palavra de uso geral, difícil de registrar sozinha |
| Renovo | O broto novo, o recomeço: tudo possível de novo | Palavra de uso comum no meio religioso |

Nos primeiros resultados da busca não apareceu plataforma do terceiro setor chamada Candeia, Mutirão ou Renovo. Isso não é garantia.

O nome é independente do tema: qualquer nome pode usar qualquer direção de cor.

## 8. Ordem de trabalho

Feito nesta branch: passos 1 a 3 da seção 4.

Próximos, cada um pequeno e conferível com `npm test`, build e comparação de telas:

1. **Decidir nome e direção.** É a sua decisão; no código é uma linha. Junto: revisar os textos da entrada e a nota do founder.
2. **Cores de estado.** Criar `sucesso`, `alerta`, `erro` e `info` em `temas.json` e trocar as 603 classes fixas, uma família por vez.
3. **Ícones.** Trocar emoji por traço, página a página, começando pelas mais vistas: projeto, onboarding, diagnóstico.
4. **Componentes base.** `Botao`, `Cartao`, `Etiqueta`, `Campo`, e um só mapa de status.
5. **Voz.** Textos das páginas, com a sua revisão.
6. **Página para investidores,** no lugar de uma apresentação.
7. **Favicon e imagem de prévia** do link.
8. **Endereço.** Caminho do site em uma variável; domínio próprio.
9. **White-label de verdade e modo escuro,** quando houver backend e pedido.

## 9. Decisões em aberto

| # | Decisão | Quem |
|---|---|---|
| 1 | Nome do produto, com pesquisa no INPI e de domínio | Founder |
| 2 | Direção visual: atual, Sinergy ou Grace | Founder |
| 3 | Nota do founder na entrada: o texto, e se leva o seu nome | Founder |
| 4 | Gênero do nome atual. Fixei masculino ("o ONGanizator"), como no login e no onboarding. É uma letra em `brand.ts` | Founder |
| 5 | O guia `/identidade` mostra os nomes candidatos. Vai ao ar antes da decisão? | Founder |
| 6 | Emoji que é conteúdo (medalhas dos selos, bandeiras de risco): fica ou vira ícone? | Founder |
