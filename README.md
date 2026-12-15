# SinergIA

**Português** | [English](README.en.md)

**Ninguém faz o bem sozinho.**

A SinergIA põe na mesma mesa as organizações sociais, quem investe nelas e os profissionais que as apoiam. Todos trabalham com as mesmas informações, do diagnóstico à prestação de contas.

**[Abrir a demonstração](https://wesleyzilva.github.io/ONGanizator/)**. Tem dados de exemplo e seis perfis para entrar. As telas estão em português e em [inglês](https://wesleyzilva.github.io/ONGanizator/en/): o botão PT | EN fica no topo de cada uma.

> O produto se chamava ONGanizator até 14/12/2026. O repositório, o endereço do site e os nomes técnicos ainda levam o nome antigo.

---

## Por que estou construindo isto

Sou Wesley, founder e engenheiro deste projeto. Construo sozinho, com IA como equipe.

O Brasil tem 917.647 organizações da sociedade civil, e mais de 80% delas não têm vínculos formais de trabalho (Ipea, Mapa das OSCs, dados até fevereiro de 2025: [total](https://bookdown.org/mosc_ipea/relatorio-estatistico-MOSC-2025/cap-evolucaoquanti.html) e [vínculos](https://bookdown.org/mosc_ipea/relatorio-estatistico-MOSC-2025/historico/perfil-MOSC_2025-08-14.pdf)). Sem equipe, falta quem cuide da contabilidade, do jurídico e da prestação de contas que um financiador pede.

Do outro lado há dinheiro que não chega. Em 2022 as empresas destinaram R$ 774 milhões do Imposto de Renda a projetos sociais e culturais, de um potencial de R$ 3,3 bilhões (Receita Federal, citada pelo [Monitor Mercantil](https://monitormercantil.com.br/incentivos-fiscais-como-maximizar-os-beneficios-para-as-empresas-que-optam-pelo-lucro-real/)).

E há um terceiro grupo: contadores, advogados e gestores que veem a IA mudar o próprio trabalho. Acredito que a mesma tecnologia que hoje preocupa tanta gente pode devolver tempo a quem cuida dos outros e abrir trabalho digno para os profissionais que queiram servir a essas organizações.

A SinergIA existe para juntar os três, às claras. Ninguém precisa ficar para trás.

---

## O que já existe

Um MVP de demonstração, no ar, com dados de exemplo. É o produto inteiro desenhado e navegável: 37 páginas, 21 funções no menu e 6 perfis de uso.

| Para quem | O que encontra |
|---|---|
| Organização social | Diagnóstico de maturidade em 5 dimensões, selos de credibilidade (Bronze, Prata, Ouro e Diamante), projetos com metas e orçamento, monitoramento com evidências e relatório anual |
| Quem investe ou patrocina | Vitrine de projetos, match por ODS, região, valor, maturidade e tração, proposta de patrocínio com o mecanismo de incentivo e painel do que o apoio realizou |
| Contador e advogado | Contabilidade da organização, estimativa de incentivos fiscais, prospecção de financiadores, risco e pacote de auditoria de cada projeto |
| Fundação e instituto | Projetos, financiadores, diagnóstico, monitoramento e impacto |

O que ainda não existe está dito mais abaixo, em [O estado em 14/12/2026](#o-estado-em-14122026).

---

## Como eu construo

Sou uma equipe de uma pessoa. Para isso dar certo, a arquitetura tem de me avisar quando eu erro e não pode depender da minha memória. Sete decisões seguram isso:

| Decisão | O que significa na prática | Onde está |
|---|---|---|
| O produto roda com a IA desligada | Uso IA para construir, não para o produto funcionar. Nenhuma tela, cálculo ou decisão chama um modelo. Trocar de fornecedor de IA não quebra nada | [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) |
| Regra de negócio é função pura, com teste | Match, maturidade, selos e estimativa fiscal ficam em um lugar só. A página importa, não calcula | `packages/shared/src/regras/` |
| Nome, cor e fonte em um arquivo | Trocar a identidade do produto é mudar uma linha. Foi assim que ONGanizator virou SinergIA | `apps/web/src/lib/brand.ts`, `apps/web/design/temas.json` |
| Cada função é um módulo | Uma entrada define o menu e a permissão dos seis perfis. Função nova é essa entrada mais a página | `apps/web/src/lib/perspective.ts` |
| O idioma é escolhido na construção | Escrevo o texto em português, dentro de `t()`. A tradução é um arquivo, e o teste acusa o que ficou sem inglês. O site sai duas vezes, sem biblioteca nova | `apps/web/src/i18n/` |
| A dívida tem catraca | O que ainda é escrito à mão é contado por um teste, e o número só pode cair | `apps/web/src/components/ui/blocos.test.ts` |
| Nada vai ao ar sem teste | A publicação roda os testes antes do build. Se um falha, o site fica como estava | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |

As instruções para qualquer IA, ou pessoa, que mexa no código ficam em [`AGENTS.md`](AGENTS.md) e valem para qualquer ferramenta.

---

## Como está organizado

```
apps/web                                 Next.js 15, exportado como site estático. É o que vai ao ar.
  src/app/<função>/page.tsx              as páginas, montadas com blocos
  src/components/ui                      blocos: Pagina, Cartao, Botao, Etiqueta, KpiCard, StatusBadge
  src/lib/perspective.ts                 módulos: o menu e a permissão de cada perfil
  src/lib/brand.ts, design/temas.json    nome do produto e tema (cores, fontes, cantos)
  src/i18n, src/lib/rotulos.ts           idiomas: t(), a tradução em en.json e os rótulos das chaves
  src/lib/api.ts, src/lib/mockData.ts    dados de exemplo
packages/shared/src/regras               regras de negócio, com o teste ao lado
apps/api                                 NestJS 11, API local com dados de exemplo. O site publicado não a usa.
productBacklog                           backlog, RAID log e pesquisas
```

Stack: [Next.js 15](https://nextjs.org/) com App Router, [React 19](https://react.dev/), [Tailwind CSS 3](https://tailwindcss.com/), TypeScript 5, [NestJS 11](https://nestjs.com/) e npm workspaces.

---

## Rodar na sua máquina

Pede Node.js 22 ou mais novo.

```bash
git clone https://github.com/wesleyzilva/ONGanizator.git
cd ONGanizator
npm install --workspaces --include-workspace-root --legacy-peer-deps
npm run dev
```

| Serviço | Endereço |
|---|---|
| Site | http://localhost:3000/ONGanizator |
| API local | http://localhost:3001 |
| Swagger | http://localhost:3001/docs |

Na tela de entrada, escolha um dos seis perfis. Para trocar depois, use "Trocar perfil" no cabeçalho ou no rodapé do menu.

O site abre em português. Para abrir em inglês:

```bash
npm run dev:en --workspace=apps/web
```

Para ver o site com outra identidade, sem editar código:

```bash
NEXT_PUBLIC_IDENTIDADE=grace npm run dev:web
```

---

## Testes

```bash
npm test
```

Os testes cobrem seis coisas:

- **As regras de negócio** em `packages/shared/src/regras/`: match entre investidor e projeto, maturidade e selos, estimativa de benefício fiscal.
- **A identidade e o design:** todo tema tem todos os tokens, as cores usadas pelas telas têm contraste de leitura, as fontes estão instaladas, e o nome do produto só é escrito em `brand.ts`.
- **A estrutura das telas:** o menu e o acesso de cada perfil, a regra de que toda página pertence a um módulo, e a contagem do que ainda é escrito à mão.
- **Os idiomas das telas:** todo texto de tela passa por `t()` e tem tradução em inglês, ou está na lista do que é igual nos dois idiomas; nenhuma chave técnica dos dados aparece crua; e nenhuma tela escreve a raiz do site, que muda com o idioma.
- **Os documentos em dois idiomas:** README e roadmap mantêm as mesmas seções em português e em inglês.
- **A squad e o roadmap:** toda ficha de papel existe e está completa, o roadmap gerado está em dia com a fonte, todo texto tem os dois idiomas, todo edital, evento e número de mercado tem fonte e data de conferência, e toda tela citada no roadmap existe.

---

## Publicação

```
push na main → GitHub Actions → testes → build estático → branch gh-pages → GitHub Pages
```

Se `npm test` falhar, a publicação para antes do build e o site fica como estava. O endereço leva `/ONGanizator`, o nome do repositório, configurado em `apps/web/next.config.js`.

---

## O estado em 14/12/2026

| | |
|---|---|
| No ar | Site estático no GitHub Pages, com dados de exemplo |
| Tamanho | 37 páginas, 21 funções no menu, 6 perfis |
| Testes | 203, rodando antes de cada publicação |
| Ainda não tem | Banco de dados, login de verdade e backend em produção |
| Espera revisão profissional | A estimativa de incentivo fiscal. Os percentuais e as bases de cálculo precisam passar por contador ou advogado, com a fonte legal |
| Em aberto | A pesquisa de marca no INPI e a de domínio para o nome SinergIA |
| Dívida conhecida | 30 páginas ainda não usam os blocos; cores de estado e ícones ainda são escritos à mão em parte das telas; o inglês das telas foi traduzido com IA e ainda não passou por revisão de gente |

---

## O que vem depois

O plano completo, fase por fase e com a porta de decisão de cada uma, está no **[roadmap](ROADMAP.md)**. O mesmo plano existe como [painel operacional](apps/web/public/painel.html), com OKRs, validação do protótipo, mercado, squad, editais e orçamento, para apresentar e imprimir. Em resumo:

1. **Fechamento e preparação:** produto apresentável em português e em inglês, squad no papel e a primeira proposta de edital.
2. **Fundação:** incubadora ou parque tecnológico, alunos no projeto e o desenho do backend.
3. **Dados de verdade:** banco, API em produção, login real e um piloto com organizações reais.
4. **Receita e pagamentos:** os primeiros clientes pagantes, e a doação por cartão sem a plataforma tocar no dinheiro.
5. **Captação e escala,** para deixar de ser uma equipe de uma pessoa.

Quem faz o trabalho é uma [squad](squad/README.md) de cinco papéis (Arquiteto, Dev, QA, SRE e Dados), hoje ocupados por agentes de IA sob a minha direção. As fichas são as mesmas para agente, aluno bolsista e contratado.

---

## Para quem quer investir ou construir junto

Estou em busca de investidores para esta ideia. Se você investe em impacto social, ou é contador, advogado ou cuida de uma organização e quer ver isto funcionando com dados de verdade, me procure pelo GitHub: [@wesleyzilva](https://github.com/wesleyzilva).

Wesley, founder

---

## Referência

<details>
<summary>Rotas</summary>

| Rota | Descrição |
|------|-----------|
| `/` | Dashboard executivo com KPIs globais |
| `/login` | Porta de entrada: apresentação do produto, perfis de demonstração e troca de perfil |
| `/registro` | Cadastrar novo perfil demo |
| `/organizacoes` | Catálogo de organizações com scores de maturidade |
| `/organizacoes/[id]` | Perfil institucional + radar de maturidade |
| `/organizacoes/[id]/editar` | Edição de organização |
| `/projetos` | Tabela completa de projetos com ações (Relatório, Auditoria, Editar) |
| `/projetos/novo` | Cadastro multi-etapa de projeto |
| `/projetos/[id]` | Detalhe: ODS, KRs, metas, orçamento, marcos, timeline |
| `/projetos/[id]/editar` | Edição de projeto |
| `/projetos/[id]/relatorio/anual` | Relatório anual com 11 seções |
| `/projetos/[id]/auditoria` | Pacote de auditoria: checklist, docs jurídicos, trilha de evidências |
| `/projetos/[id]/proposta` | Proposta para patrocinador com ODS, KRs e mecanismo recomendado |
| `/investidores` | Perfis de investidores com matching automático |
| `/investidores/[id]` | Detalhe do investidor: mandato, ODS, projetos compatíveis |
| `/investidores/[id]/editar` | Edição de investidor |
| `/investidores/[id]/match` | Motor de match inteligente |
| `/marketplace` | Vitrine pública filtrada por ODS e região |
| `/crowdfunding` | Campanhas e vaquinhas corporativas |
| `/captacao` | Seletor de mecanismo legal + calculadora de incentivo fiscal |
| `/crm` | CRM kanban de doadores (4 colunas + semáforo) |
| `/crm/lead` | Associação de financiador a lead (vínculo projeto + investidor) |
| `/diagnostico` | Quiz de maturidade institucional (score em 5 dimensões) |
| `/onboarding` | Onboarding gamificado com emissão de Selos Bronze/Prata/Ouro |
| `/risco` | Relatórios de risco reputacional |
| `/contabilidade` | DRE, lançamentos e semáforo de pendências |
| `/monitoramento` | Prestação de contas: indicadores, evidências, timeline |
| `/impacto` | Painel consolidado ESG/ODS |
| `/mentoria` | Marketplace de mentores por área de especialidade |
| `/para-investidores` | Pitch institucional para investidores |
| `/para-profissionais` | Jornada advogado + contador: dores, ganhos e módulos |
| `/permissoes` | Matriz de permissões (22 ações × 7 módulos) — adm only |
| `/configuracoes` | White-label: logo, cores, fontes, modo escuro, preview ao vivo |
| `/identidade` | Guia visual: as identidades e temas disponíveis, lado a lado — adm only |
| `/demo` | Roteiro de demo com 5 perfis, steps e falas sugeridas |

</details>

<details>
<summary>O que cada perfil vê no menu</summary>

Gerado da lista de módulos em `apps/web/src/lib/perspective.ts`.

| Perfil | Funções | Quais |
|---|---|---|
| **Administrador** | 21 | Dashboard, Organizações, Projetos, Financiadores, Prospecção, Incentivos Fiscais, Marketplace, Crowdfunding, Diagnóstico, Risco, Contabilidade, Monitoramento, Impacto & ESG, Mentoria, Para Investidores, Para Profissionais, Usuários / Perfil, Permissões, White-label, Identidade visual, Demo |
| **ONG** | 9 | Dashboard, Organizações, Projetos, Marketplace, Crowdfunding, Diagnóstico, Monitoramento, Impacto & ESG, Mentoria |
| **Investidor** | 7 | Dashboard, Projetos, Financiadores, Marketplace, Crowdfunding, Impacto & ESG, Para Investidores |
| **Advogado** | 8 | Dashboard, Organizações, Projetos, Financiadores, Prospecção, Incentivos Fiscais, Risco, Para Profissionais |
| **Contador** | 7 | Dashboard, Organizações, Projetos, Incentivos Fiscais, Contabilidade, Monitoramento, Para Profissionais |
| **Fundação / Instituto** | 8 | Dashboard, Projetos, Financiadores, Marketplace, Diagnóstico, Monitoramento, Impacto & ESG, Para Investidores |

</details>

<details>
<summary>Endpoints e usuários de exemplo da API local</summary>

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/api/auth/login` | Autenticação mock |
| `GET` | `/api/dashboard` | KPIs executivos |
| `GET` | `/api/organizacoes` | Lista de organizações |
| `GET` | `/api/organizacoes/:id/score` | Score de maturidade |
| `GET` | `/api/projetos` | Lista de projetos |
| `GET` | `/api/investidores/:id/match` | Match automático de projetos |
| `GET` | `/api/impacto/resumo` | Resumo ESG/ODS |
| `GET` | `/api/monitoramento/consolidado` | Monitoramento consolidado |
| `GET` | `/api/monitoramento/projeto/:id` | Timeline + evidências |

Usuários de exemplo. No mock, qualquer senha funciona:

| Email | Perfil |
|-------|--------|
| `admin@onganizator.com.br` | Administrador (visão completa) |
| `ong@demo.org` | ONG |
| `investidor@demo.com.br` | Investidor |
| `advogado@demo.com.br` | Advogado |
| `contador@demo.com.br` | Contador |
| `fundacao@demo.org` | Fundação/Instituto |

</details>

<details>
<summary>Regras para o uso de IA no produto</summary>

Este projeto conecta ONGs, investidores e captação de recursos — contexto crítico que exige rigor no uso de IA. Seguir estes guardrails é mandatório:

### 🔒 Segurança e Privacidade
- Nunca processar dados sensíveis (PII de beneficiários, dados financeiros, termos jurídicos confidenciais) sem controle de acesso explícito.
- Aplicar mascaramento, RBAC e criptografia ponta-a-ponta para relatórios, propostas e auditoria.
- Logs de uso de IA devem ser auditáveis e rastreáveis.

### ✅ Precisão e Não-Alucinação
- **Proibido:** usar IA como única fonte de verdade para KPIs, metas, percentuais, regras fiscais ou análise de risco.
- **Obrigatório:** validar output contra schema estruturado e dados internos antes de exibir.
- Para score de maturidade, matching, e impacto — sempre retornar dados estruturados (JSON) com explicação legível.

### 👤 Supervisão Humana
- Relatórios anuais, propostas a financiadores e análise de risco reputacional **devem passar por revisão humana** antes de publicar.
- Recomendações de captação e legal não são decisões IA — apenas sugestões para decisão humana.
- Marque explicitamente: *"Gerado com apoio de IA - Revisar antes de usar."*

### 🛡️ Proteção Contra Injeção e Entrada do Usuário
- Sanitizar toda entrada de texto (descrições de projetos, campos livres de formulário).
- Nunca confiar cegamente em prompts do usuário final — usar templates e contexto controlado.
- Validar tipo de dado e comprimento antes de enviar para LLM.

### 📋 Transparência e Rastreabilidade
- Documentar qual LLM, versão de modelo e temperatura foram usados.
- Cada artefato gerado deve ter metadados: `generated_by`, `model`, `timestamp`, `prompt_hash`.
- Manter histórico de versões para relatórios e propostas.

### ⚖️ Compliance, Viés e Responsabilidade Social
- Auditar outputs para viés, manipulação ou mensagens enganosas.
- Garantir que recomendações de investimento respeitem ODS e mandato organizacional.
- Em crowdfunding e captação: honestidade total. IA não deve produzir conteúdo que distorça capacidade financeira ou impacto.
- Revisar compliance fiscal/legal com advogado antes de publicar cálculos de incentivo ou estrutura de doação.

### 🎯 Caso de Uso: O que Usar IA Para (e o que NÃO)

| Use IA | Não Use IA |
|--------|------------|
| Resumir relatórios e consolidar dados | Análise financeira ou fiscal como fonte única |
| Sugerir estrutura de proposta | Decisão final de risco ou aprovação |
| Traduzir ou refinar texto | Valores, percentuais ou KPIs |
| Gerar drafts de comunicação | Recomendações legais ou fiscais |
| Organizar documentos jurídicos | Decisão de matching de investimento |
| Auxiliar brainstorm de narrativa de impacto | Assinatura ou autorização de contrato |

</details>

<details>
<summary>Ferramentas de IA usadas no projeto</summary>

| AI Tool | Purpose & Usage |
| :--- | :--- |
| **Google AI Studio** | Content generation, text refinement, website documentation, and marketing copy optimization. |
| **Perplexity** | Market research, competitive analysis, and information consolidation from diverse sources. |
| **Gemini** | Code assistance, architectural recommendations, proposal drafting, and technical documentation. |

</details>

---

## Documentação

- [`ROADMAP.md`](ROADMAP.md) — para onde o projeto vai, fase por fase ([English](ROADMAP.en.md))
- [`painel.html`](apps/web/public/painel.html) — o roadmap como painel operacional: fases, OKRs, validação do protótipo, mercado, como funciona um edital, squad, editais, pagamentos, orçamento e próximos passos, nos dois idiomas
- [`squad/`](squad/README.md) — os cinco papéis da squad e as skills de domínio
- [`Arquitetura-Pagamentos-PCI.md`](Arquitetura-Pagamentos-PCI.md) — como aceitar maquininha sem guardar dado de cartão nem segurar dinheiro
- [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) — o que depende de IA, o que não depende e as decisões em aberto
- [`Arquitetura-Design.md`](Arquitetura-Design.md) — onde moram nome, cores e fontes, como criar uma função nova e o plano de redesenho
- [`Arquitetura-MVP-Tradeoffs.md`](Arquitetura-MVP-Tradeoffs.md) — decisões técnicas e roadmap
- [`AGENTS.md`](AGENTS.md) — instruções para agentes de IA e para quem chega ao código
- [`One-Page-ONGanizator.md`](One-Page-ONGanizator.md) — pitch executivo para investidores
- [`Overview.md`](Overview.md) — visão geral de módulos e jornadas
- [`BenchMark.md`](BenchMark.md) — análise competitiva e posicionamento
- [`productBacklog/raidLog.md`](productBacklog/raidLog.md) — log de sprints, riscos e decisões

---

## Licença

MIT
