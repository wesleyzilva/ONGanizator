# AGENTS.md

Instruções para qualquer agente de IA, ou pessoa nova, que for mexer neste repositório.

Este arquivo é a fonte única dessas instruções e vale para qualquer ferramenta. Se uma ferramenta pedir arquivo próprio (`CLAUDE.md`, `GEMINI.md`, regras do Copilot ou do Cursor), ele só aponta para cá; não duplique o conteúdo.

## O que é

SinergIA (antes ONGanizator) é uma plataforma de governança, captação e monitoramento de impacto social. Hoje é um MVP de demonstração: site estático no GitHub Pages, dados mock, sem banco e sem backend em produção.

O produto se apresenta como SinergIA desde 14/12/2026. O repositório, o endereço do site (`/ONGanizator`), o pacote `@onganizator/shared` e a documentação antiga ainda levam o nome anterior; não os renomeie sem pedido.

## Comandos

```bash
npm install --workspaces --include-workspace-root --legacy-peer-deps   # instalar
npm run dev                                                            # web em :3000 e API em :3001
npm test                                                               # testes das regras de negócio e do design (Node 22+)
npm run build --workspace=apps/web                                     # build estático nos dois idiomas, o mesmo do deploy
npm run roadmap                                                        # regrava ROADMAP.md, ROADMAP.en.md e o painel a partir de roadmap/roadmap.json
```

## Estrutura

| Pasta | O que é |
|---|---|
| `apps/web` | Next.js 15 (App Router), exportado como site estático. É o que vai ao ar. |
| `apps/api` | NestJS 11, API local com dados mock. O site publicado não a usa. |
| `packages/shared` | Tipos e regras de negócio compartilhados. |
| `productBacklog/` | Backlog, RAID log e pesquisas. |
| `squad/` | As fichas dos cinco papéis (Arquiteto, Dev, QA, SRE, Dados) e as skills de domínio. |
| `roadmap/` | A fonte do roadmap (`roadmap.json`) e o gerador das saídas. |

## Squad

- O trabalho é feito por papéis: Arquiteto, Dev, QA, SRE e Dados. Antes de começar, leia a ficha do seu papel em `squad/` (guia em `squad/README.md`).
- Quem escreve não aprova o próprio trabalho: QA roda em outra sessão.
- Assunto de pagamento, cartão, Pix ou repasse: leia antes `squad/skills/pagamentos-pci.md`. A plataforma não guarda dado de cartão nem segura dinheiro (`Arquitetura-Pagamentos-PCI.md`); mudar isso é decisão do founder com advogado.
- Edital e captação: `squad/skills/captacao-editais.md`. A lista de editais mora só em `roadmap/roadmap.json`.
- Papel novo ou skill nova entra no `roadmap/roadmap.json` e ganha ficha; `tests/squad.test.ts` confere os dois lados.

## Antes de entregar

1. `npm test` passa.
2. `npm run build --workspace=apps/web` passa.
3. A validação feita, ou o bloqueio, fica registrada em `productBacklog/raidLog.md`.

Push na `main` publica o site (GitHub Actions, depois GitHub Pages). O deploy roda os testes antes do build.

## Regras de negócio

- Vivem em `packages/shared/src/regras/`, como funções puras com o teste no arquivo ao lado. Página não calcula: importa.
- Mudou uma regra, muda o teste no mesmo commit, e a mensagem do commit diz o porquê. Teste que quebra sem motivo declarado é erro no código; não se ajusta o teste para passar.
- Regra legal ou fiscal (valor, percentual, base de cálculo, elegibilidade, texto de lei) não muda sem fonte legal e revisão de contador ou advogado. Na dúvida, pare e pergunte.
- Toda tela com regra legal mantém o aviso de revisão profissional.
- As decisões de produto em aberto estão em `Arquitetura-IA-Independencia.md`. Não as resolva por conta própria.

## Identidade e design

- O nome do produto mora em `apps/web/src/lib/brand.ts`. Tela não escreve o nome: importa `MARCA`. O teste quebra se alguém escrever.
- Cores, fontes e raios moram em `apps/web/design/temas.json`. Página não leva hex, cor em `style` nem nome de fonte: usa as classes do tema (`brand-*`, `accent-*`, `gray-*`, `font-titulo`, `rounded-*`).
- Token novo entra em todos os temas. `npm test` confere a estrutura, o contraste de leitura (4,5 para 1) e as fontes. Se o contraste não passar, mude a cor; não ajuste o teste.
- Ícone de interface é de traço (`lucide-react`). Emoji só como conteúdo.
- Não troque a identidade publicada (`IDENTIDADE_PADRAO`), o nome, o tema nem os textos das identidades sem pedido explícito: são decisões do founder.
- Texto de tela segue a seção "Voz" de `Arquitetura-Design.md`. O plano de redesenho e as decisões em aberto estão lá. Não as resolva por conta própria.

## Funções e páginas

- Cada função do produto é uma entrada em `MODULOS` (`apps/web/src/lib/perspective.ts`): grupo do menu, rótulo, rota, ícone e perfis. O menu e a permissão de rota saem dessa lista. Função nova = uma entrada ali e a página em `apps/web/src/app/<rota>/page.tsx`. O teste acusa página sem módulo e módulo sem página.
- Mudar quem acessa o quê é decisão de produto. O teste guarda a foto do menu e do acesso de cada perfil; só mude a foto com pedido explícito.
- Página com menu começa por `Pagina` e é montada com os blocos de `apps/web/src/components/ui` (`Cartao`, `Botao`, `Etiqueta`, `KpiCard`, `StatusBadge`). Não escreva margem, título, botão nem cartão à mão.
- Faltou um bloco? Crie em `components/ui`, só com classes do tema, e use. Não copie o HTML de outra página.
- `components/ui/blocos.test.ts` conta o que ainda é escrito à mão. O número só cai: reduziu, baixe o teto no mesmo commit. Subiu, use o bloco.

## Documentos em dois idiomas

- `README.md` e `ROADMAP.md` têm versão em inglês (`README.en.md`, `ROADMAP.en.md`), para apresentar o projeto a investidores. Mudou um, mude o outro no mesmo commit. O teste `tests/docs.test.ts` acusa seção faltando e número que não bate com o código.
- O roadmap não se edita à mão. A fonte é `roadmap/roadmap.json`, com cada texto em `pt` e `en`; `npm run roadmap` grava `ROADMAP.md`, `ROADMAP.en.md` e o painel `apps/web/public/painel.html`. O teste `tests/roadmap.test.ts` acusa saída fora de dia, texto sem tradução e edital sem fonte.
- Data, prazo e valor de edital entram com a fonte e a data da conferência. Não invente; o que não foi conferido fica escrito como não conferido.
- O mesmo vale para número de mercado, regra de edital e nível de maturidade (chaves `mercado`, `jornada_edital` e `validacao`). Conta feita por nós leva o aviso "conta nossa". Tela citada no roadmap precisa existir, com o nome do menu: o teste confere.
- O português é a fonte. O inglês traduz o sentido, não palavra por palavra, e mantém a voz do founder em primeira pessoa.
- Os demais documentos são só em português.

## Idiomas das telas

- O site sai em português, na raiz, e em inglês, em `/en`, cada um em uma construção. `npm run build --workspace=apps/web` faz as duas (`apps/web/scripts/idiomas.mjs`).
- Texto de tela é escrito em português dentro de `t()` (`apps/web/src/i18n`), e a tradução entra em `apps/web/src/i18n/en.json` no mesmo commit. O teste acusa texto fora de `t()`, tradução que falta e tradução sem uso.
- Texto igual nos dois idiomas (nome de pessoa, organização, cidade, lei) entra em `apps/web/src/i18n/iguais.json`, e não em `en.json`.
- Data, número e moeda usam `LOCALE`. Não escreva `'pt-BR'` na tela.
- Dado de exemplo, chave e regra de negócio ficam em português; a tradução acontece ao aparecer. `dados(...)` não traduz o que tem forma de chave (`'pendente'`, `'em_andamento'`).
- Chave não vai crua para a tela: passe por um rótulo de `apps/web/src/lib/rotulos.ts` (`rotuloDaSituacao`, `rotuloDaFrequencia`, `rotuloDoMatch`). Chave nova nos dados pede rótulo novo ali. `t(variavel)` não passa no teste.
- A raiz do site muda com o idioma. Não escreva `/ONGanizator` na tela: use `caminhoSemRaiz` e `enderecoNoIdioma` (`apps/web/src/i18n`).
- A troca PT | EN fica no cabeçalho. Página que abre sem cabeçalho (a entrada e o registro) leva o próprio `<TrocaDeIdioma />`: o teste acusa a que não tiver.
- Os textos da identidade em inglês moram em `brand.ts`, no campo `en`, ao lado do português; a ideia de cada tema, em `temas.json`, no campo `ideia_en`.
- O teste não vê se o inglês está bom, nem o que só aparece depois de um clique: texto novo em inglês pede revisão de gente, com o site aberto nos dois idiomas.
- Detalhes em `Arquitetura-Design.md`, seção 10.

## IA no produto

- O produto roda com a IA desligada. Nenhuma tela, cálculo, score ou decisão depende de chamada a modelo.
- IA entra só como apoio (rascunho, resumo, sugestão) e nunca como fonte de KPI, valor, percentual, regra fiscal ou decisão de match e de risco. Os guardrails estão no `README.md`.
- Recurso novo com IA segue `Arquitetura-IA-Independencia.md`: uma interface única na API, fornecedor escolhido por variável de ambiente, desligado por padrão, saída validada por schema, e a tela continua funcionando sem ele.
- Nenhum SDK de IA entra nas dependências sem decisão registrada no RAID log.

## Código

- Next com `output: 'export'`: rota dinâmica precisa de `generateStaticParams`; página client que depende de `params` usa wrapper server mais componente client; `params` é `Promise` (Next 15); server component não tem `onClick`.
- `'use client'` só em página com estado.
- Os dados passam por `apps/web/src/lib/api.ts` quando possível. O mock é `apps/web/src/lib/mockData.ts`.
- Mudou dado compartilhado, avalie juntos `mockData.ts`, `apps/api/src/mock/seed.ts` e `packages/shared/src/index.ts`.
- Menus e permissões ficam só em `apps/web/src/lib/perspective.ts` (`MODULOS` e `ROTAS_FORA_DO_MENU`).
- Campo do contrato compartilhado (`packages/shared`) não se renomeia nem se remove sem pedido explícito.
- `apps/api` importa só tipos de `packages/shared`. O pacote é consumido como fonte TypeScript e a API compilada não o carrega em Node.
- O mock não leva dado pessoal real, credencial nem documento sensível.
- Nomes de domínio e documentação em português, como já estão (`razaoSocial`, `valorMeta`).
- Não troque o fim de linha de arquivo existente (há arquivos em CRLF e em LF). Edite só as linhas necessárias.
