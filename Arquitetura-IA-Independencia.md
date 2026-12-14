# ONGanizator - O que depende de IA e o que não depende

Última revisão: 2026-12-14

## 1. Regra

**O produto roda com a IA desligada.** A IA é apoio trocável. Se o fornecedor mudar, encarecer, mudar os termos de uso ou sair do ar, o site continua publicado, as contas continuam as mesmas e o time continua conseguindo entregar.

Isso vale para três coisas diferentes:

| Camada | Pergunta | Situação em 2026-12-14 |
|---|---|---|
| Produto | Alguma tela, cálculo ou decisão chama um modelo? | Não. Não há SDK nem chave de IA no código ou nas dependências, e o site é estático. |
| Processo | Dá para entregar sem uma IA específica? | Sim, desde que os testes e o build passem. As instruções para agentes estão em `AGENTS.md`, que qualquer ferramenta lê. |
| Conteúdo | Texto e pesquisa gerados com IA foram revisados por gente? | Parcial. As regras legais e fiscais ainda não passaram por contador ou advogado (seção 6). |

## 2. Onde a IA está hoje

- **No produto:** em lugar nenhum. O "motor de match inteligente", a "proposta automática" e o "relatório automático" são fórmulas e modelos preenchidos com dados.
- **No processo:** código (GitHub Copilot, com commits e branches `copilot/*` no histórico, e Gemini), pesquisa de mercado e de legislação (Perplexity), textos (Google AI Studio). A lista oficial fica em "Ferramentas de IA" no `README.md`.
- **No plano:** Fase 5 de `Arquitetura-MVP-Tradeoffs.md` (classificação documental, sugestão de mecanismo legal, revisão de contrato, alertas de risco, sumarização de evidências).

## 3. Ação 1 - Não precisa de IA

É o núcleo. Tem de funcionar, e ser possível de manter, sem nenhuma IA.

| O quê | Onde fica | Teste |
|---|---|---|
| Match investidor × projeto | `packages/shared/src/regras/match.ts` | `match.test.ts` |
| Maturidade e selos | `packages/shared/src/regras/maturidade.ts` | `maturidade.test.ts` |
| Estimativa de benefício fiscal | `packages/shared/src/regras/fiscal.ts` | `fiscal.test.ts` |
| Tabela de mecanismos legais | `MARCOS_LEGAIS` em `apps/web/src/lib/mockData.ts` | Sem teste; pede revisão profissional (seção 6) |
| Permissões e menus por perfil | `apps/web/src/lib/perspective.ts` | Sem teste |
| Relatório anual, proposta, pacote de auditoria | Páginas em `apps/web/src/app/projetos/[id]/` | Sem teste; são modelos preenchidos com dados |
| Contabilidade, KPIs, CRM, monitoramento | Funções de `mockData.ts` e páginas | Sem teste |
| Build e deploy | `.github/workflows/deploy.yml` | Roda `npm test` antes do build |

## 4. Ação 2 - Dá para fazer com IA

É apoio. É trocável e, se sumir, o produto continua.

| O quê | Condição |
|---|---|
| Escrever e refatorar código | Só entra na `main` com `npm test` e build passando, e com revisão de quem pediu. |
| Pesquisa de mercado e de legislação | É rascunho. A regra só entra na tabela de mecanismos depois de contador ou advogado conferir, com fonte e data. |
| Pitch, mídia social, documentação | Livre, com revisão antes de publicar. |
| Fase 5 (ainda não existe): classificar documento, sugerir mecanismo, revisar contrato, alertar risco, resumir evidências | Sempre sugestão para decisão humana, dentro dos guardrails do `README.md` e das regras da seção 7. |

O que **não** vai para a IA, em nenhuma fase: KPI, valor, percentual, regra fiscal, decisão final de risco, decisão de match e assinatura de contrato. Está na tabela "Use IA / Não Use IA" do `README.md`.

## 5. O que garante a independência

1. **Regra em um lugar só, com teste.** As regras de negócio são funções puras em `packages/shared/src/regras/`. As páginas importam; não calculam. O teste ao lado de cada arquivo fixa o comportamento.
2. **Portão antes do deploy.** O deploy roda `npm test` antes do build. Se uma regra mudar sem o teste mudar junto, não publica.
3. **Instruções fora da ferramenta.** `AGENTS.md` na raiz vale para qualquer agente. Nada do que o time combinou fica só no histórico de conversa de um fornecedor.
4. **Registro.** Toda entrega registra a validação em `productBacklog/raidLog.md`.

### Se a IA mudar amanhã

- No produto: nada a fazer.
- No processo: a ferramenta nova lê `AGENTS.md`; `npm test` e `npm run build --workspace=apps/web` dizem se o que ela escreveu quebrou algo.
- Atualizar a tabela "Ferramentas de IA" do `README.md`.

## 6. Decisões em aberto

A extração das regras para `packages/shared` não mudou o que as telas mostram. Ela deixou visíveis decisões que são de produto ou de revisão profissional, e que nenhuma IA deve tomar sozinha.

| # | Decisão | Quem decide | Hoje |
|---|---|---|---|
| 1 | Qual é a regra oficial de match | Produto | Há três leituras: filtro sim/não (`projetoElegivel`), quantidade de ODS em comum (`contarOdsEmComum`, em `/investidores/[id]`) e score de 0 a 100 (`calcularScoreMatch`, em `/investidores/[id]/match`). |
| 2 | Uma pontuação só para maturidade | Produto | `/diagnostico` usa sim/não e a média das dimensões; `/onboarding` usa sim/parcial/não e o percentual ponderado geral. As mesmas respostas dão notas diferentes. |
| 3 | Bordas do score de match | Produto | A tração não tem teto, então captação acima da meta leva o total acima de 100. O texto do ticket é o mesmo dentro ou fora do intervalo. Investidor sem regiões recebe 10 pontos com o texto "Fora das regiões alvo". O anel chama de "Excelente" a partir de 80, e o grupo "Excelentes matches" começa em 70. |
| 4 | Revisão da tabela de mecanismos e da calculadora | Contador ou advogado | Nenhum valor foi conferido. Exemplo: a doação direta calcula o limite como 2% da receita operacional líquida, e a Lei 9.249/95 (art. 13, § 2º, III) fala em 2% do lucro operacional. Cada mecanismo precisa de fonte legal, data da revisão e nome de quem revisou. |
| 5 | Cópias de regra na API local | Técnico | `apps/api/src/investidores/investidores.controller.ts` repete o filtro de elegibilidade e `organizacoes.controller.ts` repete a derivação das dimensões do score. Unificar quando a API for para produção, o que pede compilar `packages/shared` para Node. |
| 6 | Mecanismo recomendado na proposta | Produto | `getMecanismoRecomendado` ainda está na página `projetos/[id]/proposta`: escolhe por ordem fixa de prioridade e ODS em comum. |

## 7. Quando a IA entrar no produto

Vale a partir da Fase 5. Antes disso é preciso a API real (Fase 1), porque o site estático é público e não pode guardar chave de fornecedor.

1. **Uma porta só.** Uma interface na API por caso de uso (classificar documento, sugerir mecanismo, resumir evidências) e um adaptador por fornecedor. Página, controller e regra não importam SDK de fornecedor.
2. **Fornecedor por configuração.** Fornecedor e modelo vêm de variável de ambiente. Sem a variável, o recurso fica desligado e a tela mostra o caminho manual.
3. **Chave só no servidor.** Nenhuma chave em `apps/web`.
4. **Prompt versionado.** Cada prompt é um arquivo do repositório, com contexto controlado. Texto livre do usuário é sanitizado e limitado antes de entrar.
5. **Saída validada.** A resposta passa por schema antes de aparecer. Fora do schema, descarta e cai no caminho manual.
6. **Rastro.** Todo artefato gerado leva `generated_by`, `model`, `timestamp` e `prompt_hash`, e a marca "Gerado com apoio de IA - Revisar antes de usar.", como o `README.md` pede. Hoje isso não existe no código porque não há IA no produto.
7. **Regra continua determinística.** Resultado de IA não entra em `packages/shared/src/regras/`.
8. **Troca ensaiada.** Um conjunto pequeno de exemplos com a resposta esperada fica no repositório, para comparar fornecedores antes de trocar.

## 8. Como conferir

```bash
npm test                              # regras de negócio
npm run build --workspace=apps/web    # build estático, o mesmo do deploy
```
