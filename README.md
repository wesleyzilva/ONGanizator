# ONGanizator

**Plataforma de Governança, Captação e Monitoramento de Impacto Social**

> O produto se apresenta como **SinergIA** desde 14/12/2026. O repositório, o endereço do site e a documentação anterior ainda usam o nome ONGanizator.

> MVP Demo · Next.js 15 · NestJS 11 · Tailwind CSS · Dados Mock · GitHub Pages

🌐 **[Demo ao vivo](https://wesleyzilva.github.io/ONGanizator/)**

---

## O que é

ONGanizator é uma plataforma digital que conecta organizações de impacto social (ONGs, cooperativas e negócios sociais) com investidores, patrocinadores e financiadores, oferecendo:

- **Onboarding gamificado** — diagnóstico institucional com emissão de Selos Bronze/Prata/Ouro
- **Governança** — diagnóstico de maturidade em 5 dimensões e gestão de risco reputacional
- **Marketplace de projetos** — vitrine pública filtrada por ODS, região e faixa de aporte
- **Matching automático** — vincula investidores aos projetos alinhados ao seu mandato e ODS
- **Monitoramento** — relatórios, evidências fotográficas, timeline e indicadores de impacto
- **Relatório ESG/ODS** — prestação de contas auditável para financiadores
- **Captação multicanal** — crowdfunding, CRM de doadores, calculadora de incentivos fiscais
- **Contabilidade** — DRE e lançamentos contábeis da ONG
- **Mentoria** — marketplace de mentores para acelerar maturidade institucional

---

## Rotas implementadas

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

---

## Jornadas por perfil

O sidebar adapta o menu ao perfil ativo. Troca de perfil via footer da sidebar ("⇄ Trocar perfil") ou badge clicável no header.

| Perfil | Módulos disponíveis |
|--------|-------------------|
| **Administrador** | Todos os módulos + Permissões + Configurações + Demo |
| **ONG** | Dashboard · Organizações · Projetos · Marketplace · Diagnóstico · Monitoramento · Impacto · Mentoria · Onboarding |
| **Investidor** | Dashboard · Projetos · Investidores · Marketplace · Crowdfunding · Impacto · Para Investidores |
| **Advogado** | Dashboard · Organizações · Projetos · Investidores · CRM · Captação · Risco · Contabilidade |
| **Contador** | Dashboard · Organizações · Projetos · Captação · Contabilidade · Monitoramento · Para Profissionais |
| **Fundação** | Dashboard · Projetos · Investidores · Marketplace · Diagnóstico · Monitoramento · Impacto · Para Investidores |

---

## Stack

### Frontend
- [Next.js 15.3.3](https://nextjs.org/) — App Router, Server Components, `output: 'export'`
- [React 19](https://react.dev/) · [Tailwind CSS 3](https://tailwindcss.com/) · TypeScript 5

### Backend (API local)
- [NestJS 11](https://nestjs.com/) — BFF modular, Swagger em `/docs`
- Dados mock em memória (sem banco de dados)

### Monorepo
```
ONGanizator/
├── apps/
│   ├── web/        # Next.js 15 (frontend)
│   └── api/        # NestJS 11 (API local)
├── packages/
│   └── shared/     # Tipos TypeScript compartilhados
└── package.json    # npm workspaces
```

---

## Rodando localmente

**Requisitos:** Node.js 18+ e npm 9+

```bash
git clone https://github.com/wesleyzilva/ONGanizator.git
cd ONGanizator
npm install --workspaces --include-workspace-root --legacy-peer-deps
npm run dev
```

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:3000/ONGanizator |
| API | http://localhost:3001 |
| Swagger | http://localhost:3001/docs |

**Credenciais demo** — qualquer senha funciona no mock:

| Email | Perfil |
|-------|--------|
| `admin@onganizator.com.br` | Administrador (visão completa) |
| `ong@demo.org` | ONG |
| `investidor@demo.com.br` | Investidor |
| `advogado@demo.com.br` | Advogado |
| `contador@demo.com.br` | Contador |
| `fundacao@demo.org` | Fundação/Instituto |

> Dica: após login, use o footer da sidebar ("⇄ Trocar perfil") para navegar entre perspectivas sem sair.

---

## Testes

```bash
npm test
```

Cobre as regras de negócio em `packages/shared/src/regras/`: match investidor × projeto, maturidade e selos, estimativa de benefício fiscal. As páginas importam essas funções e não recalculam.

Cobre também a identidade e o design: os temas em `apps/web/design/temas.json` (todos os tokens presentes, contraste de leitura, fontes instaladas) e a regra de que o nome do produto só é escrito em `apps/web/src/lib/brand.ts`.

E cobre a estrutura das telas: o menu e o acesso de cada perfil (`apps/web/src/lib/perspective.ts`), a regra de que toda página pertence a um módulo, e a contagem do que ainda é escrito à mão em vez de usar os blocos de `apps/web/src/components/ui`.

Os testes pedem Node.js 22 ou mais novo, a mesma versão do deploy.

---

## Endpoints da API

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

---

## Deploy (GitHub Pages)

Deploy automático via GitHub Actions a cada push em `main`.

```
push → main → GitHub Actions → testes → build estático → branch gh-pages → GitHub Pages
```

Se `npm test` falhar, o deploy para antes do build e o site publicado fica como estava.

Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

> `basePath` e `assetPrefix` configurados como `/ONGanizator` no `next.config.js`.

---

## Ferramentas de IA

| AI Tool | Purpose & Usage |
| :--- | :--- |
| **Google AI Studio** | Content generation, text refinement, website documentation, and marketing copy optimization. |
| **Perplexity** | Market research, competitive analysis, and information consolidation from diverse sources. |
| **Gemini** | Code assistance, architectural recommendations, proposal drafting, and technical documentation. |

---

## Guardrails de IA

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

---

## Documentação

- [`One-Page-ONGanizator.md`](One-Page-ONGanizator.md) — pitch executivo para investidores
- [`Overview.md`](Overview.md) — visão geral de módulos e jornadas
- [`Arquitetura-MVP-Tradeoffs.md`](Arquitetura-MVP-Tradeoffs.md) — decisões técnicas e roadmap
- [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) — o que depende de IA, o que não depende e as decisões em aberto
- [`Arquitetura-Design.md`](Arquitetura-Design.md) — onde moram nome, cores e fontes, as direções visuais e o plano de redesenho
- [`AGENTS.md`](AGENTS.md) — instruções para agentes de IA e para quem chega ao código
- [`BenchMark.md`](BenchMark.md) — análise competitiva e posicionamento
- [`productBacklog/raidLog.md`](productBacklog/raidLog.md) — log de sprints, riscos e decisões

---

## Licença

MIT
