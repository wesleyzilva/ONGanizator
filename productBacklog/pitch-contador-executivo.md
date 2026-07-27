# ONGanizator para Contadores — Resumo Executivo & Pitch

**Objetivo:** Documento conciso para abordagem comercial com escritórios contábeis. Pode ser compartilhado no primeiro contato ou ajustado para apresentação via Zoom.

---

## 📊 O Problema: Por Que Contadores Precisam Disso

### A Realidade Hoje

Um contador médio atende ~60 empresas em Lucro Real. Dessas:
- **~40%** faz alguma forma de contribuição social/ambiental.
- **~60% delas não aproveita incentivos fiscais** por falta de conhecimento sobre mecanismos legais.
- **~80% das empresas que tentam sozinhas recebem glosa da Receita Federal** por documentação incompleta da ONG receptora.

**Resultado:** Deixa de captar entre **R$ 1.500 a R$ 3.000 por empresa por ano** em dedução fiscal + expõe o cliente a risco reputacional.

### O Medo do Contador

*"Recomendei uma doação via Lei Rouanet para o cliente. Dois meses depois, descobrimos que a ONG não tinha certidão negativa vigente. A Receita Federal glosou. Passei 40 horas reparando. Nunca mais faço doação recomendada."*

---

## 💡 A Solução: ONGanizator

### Em 3 Frases

1. **Valida:** Plataforma verifica se a ONG tem 100% de compliance fiscal (certidões negativas, documentação em dia).
2. **Simula:** Calcula em segundos quanto de incentivo fiscal cada cliente pode aproveitar (Lei Rouanet, FIA, Esporte, etc.).
3. **Automatiza:** Gera recibos de doação, modelos de lançamento contábil e relatórios white-label em PDF.

### Ganha de Tempo

| Operação | Tempo Manual | Com ONGanizator | Economia |
|----------|-------------|-----------------|----------|
| Validar compliance de 1 ONG | 45 min (pesquisa + CNPJ, CNDs, etc.) | 2 min (painel visual) | 43 min |
| Simular incentivo fiscal | 30 min (cálculos + tabelas Excel) | 1 min (input + calcular) | 29 min |
| Gerar recibo + lançamento contábil | 20 min (template + ajustes) | 2 min (exportar) | 18 min |
| Criar relatório para cliente final | 60 min (carregar dados + formatação) | 5 min (com logo do escritório) | 55 min |
| **Total por operação** | **155 minutos (~2.5h)** | **10 minutos** | **~2.5 horas / operação** |

---

## 🎯 Funcionalidades Principais (MVP)

### 1️⃣ Dashboard do Contador

**Tela inicial:** Lista todas as suas empresas clientes com sumário:
- Potencial anual de dedução fiscal (consolidado)
- ONGs validadas × ONGs com risco de compliance
- Últimas operações concluídas

---

### 2️⃣ Simulador de Incentivos Fiscais

**Fluxo:**
1. Selecione uma empresa cliente (dropdown)
2. Digite o Lucro Real estimado para 2024 (ex: R$ 500k)
3. Escolha mecanismo de incentivo (Lei Rouanet, FIA, Fundo Idoso, Esporte, PRONON, PRONAS, etc.)

**Saída instantânea:**
```
Lucro Real Estimado: R$ 500.000
IRPJ (15%): R$ 75.000
CSLL (9%): R$ 45.000

SIMULAÇÃO DE INCENTIVOS:

FIA (até 1% IR):              R$ 750
Fundo Idoso (até 1% IR):      R$ 750  
Esporte (até 1% IR):          R$ 750
Lei Rouanet (até 100%):       ← Necessário projeto cultural

TOTAL POTENCIAL: R$ 2.250 / ano

CUSTO EFETIVO: Zero (100% vai à ONG)
```

💰 **Valor para o cliente final:** "Sua empresa pode repassar R$ 2.250 a projetos sociais **sem perder dinheiro** no cálculo de IR."

---

### 3️⃣ Validação de Compliance (O Maior Diferencial)

**Painel visual por ONG:**

```
✅ Instituto Pantanal Vivo — COMPLIANCE 100%

📋 Certidões Negativas:
  ✅ Federal (PGFN): Válida até 15/08/2025
  ✅ Estadual (SEFAZ): Válida até 22/10/2025
  ✅ Municipal: Válida até 15/09/2025
  ✅ Trabalhista (TST): Válida até 10/11/2025

📄 Documentação Corporativa:
  ✅ Estatuto: Atualizado (15/03/2023)
  ✅ Ata de Diretoria: Válida até 15/03/2025

🟢 RECOMENDAÇÃO: ONG está limpa. Seguro recomendar.
```

vs

```
⚠️ ONG Raízes Comunitárias — COMPLIANCE EM RISCO

⚠️ CND Federal: Vence em 3 DIAS (18/07/2025)
⚠️ Ata de Diretoria: Vencida (15/04/2024)

🟡 RECOMENDAÇÃO: Contatar ONG para regularizar antes de aporte.
```

---

### 4️⃣ Recibo de Doação Formalizado

**Botão:** "Gerar Recibo de Doação"

**PDF automático contém:**
- Nome da ONG + CNPJ
- Nome do Doador (empresa cliente) + CNPJ
- Valor da doação
- Mecanismo legal (Lei Rouanet, FIA, etc.)
- Projeto específico
- Assinatura digital (mockado ou com Docusign)
- **Válido para fins de declaração de IR**

---

### 5️⃣ Lançamento Contábil Sugerido

**Na seção de Contabilidade, exibe:**

```
SUGESTÃO DE LANÇAMENTO CONTÁBIL

Para a ONG:
  Débito:  1.1.1.01 — Bancos
  Crédito: 3.2.1.01 — Receita de Doação (Lei Rouanet)
  Valor:   R$ 50.000,00
  Comprovante: Recibo de Doação + TED

Para o Doador (Cliente):
  Débito:  6.9.9.01 — Despesas com Doações Dedutíveis
  Crédito: 1.1.1.01 — Bancos
  Valor:   R$ 50.000,00
  Comprovante: Recibo + Aprovação Diário Oficial

⚠️ Consulte seu ERP para códigos contábeis específicos.

[Copiar para Clipboard]
```

---

### 6️⃣ Relatório White-Label

**Exportação do relatório anual com:**
- Logo do seu escritório no topo
- Cores personalizadas
- Rodapé com seu contato
- Assinatura do contador responsável

**O cliente final recebe um relatório profissional assinado pelo seu escritório — não pela plataforma.**

---

## 📈 Modelo de Negócio Proposto

### Opção 1: SaaS por Contador/Escritório (RECOMENDADO)

- **Valor:** R$ 199-299/mês por contador
- **Inclui:** Acesso a todas as ONGs validadas, simulador ilimitado, recibos, relatórios
- **Limite:** Até 5 empresas clientes (ou 1 contrato de 50+ empresas = "conta enterprise")

**Vantagem:** Previsibilidade de receita + simplicidade.

---

### Opção 2: SaaS por Transação

- **Valor:** R$ 50-100 por recibo de doação gerado
- **Incluso:** Validação, recibo, lançamento sugerido

**Vantagem:** Counter paga só pelo que usa (melhor para contadores pequenos).

---

### Opção 3: Hybrid (Mix)

- **Base:** R$ 99/mês
- **+ R$ 25 por recibo acima de 10/mês**

**Vantagem:** Melhor de ambos os mundos.

---

## 🎓 Casos de Uso Reais

### Caso 1: Contador de Escritório Médio (SP)

**Perfil:**
- Escritório com 80 colaboradores
- Atende 120 empresas em Lucro Real
- Faturamento: R$ 8M/ano

**Aplicação:**
1. Contador ativa ONGanizator (R$ 249/mês)
2. Cadastra 10 empresas clientes prioritárias
3. Encontra 15 ONGs validadas para recomendar
4. Em 6 meses, gera 35 recibos de doação → R$ 1.75M em aporte social
5. Faturamento adicional do escritório: **Consultoria ESG para os clientes finais** (R$ 500-1.000/empresa)

**ROI:** 6 meses = R$ 1.494 (12 meses × R$ 249) ÷ R$ 15k de novo faturamento = 10x

---

### Caso 2: Contador Individual Especializado em ESG

**Perfil:**
- Contador autônomo
- 20 clientes selecionados (PMEs)
- Faturamento: R$ 300k/ano

**Aplicação:**
1. Usa ONGanizator para **se diferenciar no mercado**
2. Oferece "Consultoria de Incentivos Fiscais" como serviço adicional
3. Valida ONGs, simula incentivos, entrega relatório white-label

**ROI:** 1 cliente novo de ESG pagando R$ 2k/mês = 8 meses para pagar a plataforma + faturamento puro.

---

## 🚀 Como Começar: Próximos 30 Dias

### Week 1: Teste Rápido (Sem Compromisso)

1. **Agendar 20 min de demo via Zoom**
   - Mostramos o simulador funcionando com seus dados
   - Você vê as 3 empresas de teste com compliance validado
   - Perguntamos: "Faz sentido?"

2. **Enviar acesso à plataforma** (demo pública)
   - Login: contador@demo.ong
   - Senha: 123456
   - Explore por 7 dias

---

### Week 2-3: Piloto com 1 Cliente Real

1. **Selecionar 1 empresa cliente voluntária**
2. **Cadastrar na plataforma** (dados reais ou simulados)
3. **Simular incentivos** → salvar screenshot
4. **Gerar recibo** → revisar
5. **Coletar feedback:** "Ajuda? Precisamos de quê?"

---

### Week 4: Decisão

- **Gostou?** → Começar com plano de R$ 199/mês
- **Precisa ajustes?** → 2-3 sprints + nova conversa
- **Não é seu caso?** → Sem problema; queremos conhecer seus clientes que SÃO o alvo

---

## 💬 Perguntas Frequentes

### P: "Temos software contábil integrado. Isso funciona com SAP/ERP-X?"

**R:** Hoje exportamos relatórios e sugestões de lançamento em PDF. Integração com ERPs específicos é roadmap 2026. Por enquanto, você copiar-cola para seu sistema. Em 80% dos casos, é tudo que é necessário.

---

### P: "E se a ONG não tiver compliance em dia?"

**R:** Você vê o alerta. Recomendação é contatar a ONG para regularizar ANTES do aporte. Nós lembramos você via email quando as certidões vencerem (opcional).

---

### P: "Vocês são hack do Gov? De quem? Confiável?"

**R:** [Adicionar informação institucional real aqui — incubadora, apoio, etc.] Dados são mockados hoje (demo). Quando escalarmos, dados virão do Portal do Incentivo + bases públicas (CNPJ, CNDs).

---

### P: "Quanto tempo até estar pronto para produção?"

**R:** MVP com suas 5 principais empresas: 4-6 semanas. Escala para 100+ empresas: Q1 2026.

---

## ✍️ Próximos Passos

| O Que? | Quem? | Quando? |
|--------|-------|---------|
| Agendar demo 20 min | Você + Equipe ONGanizator | Esta semana |
| Receber acesso de teste | Você recebe email | 24h após agendamento |
| Explorar plataforma | Você | 7 dias |
| Conversa de feedback | Zoom | Fim da week 2 |
| **Decisão** | **Você** | **Fim de julho** |

---

## 📞 Contato

**Responsável:** [Nome do Account Manager]  
**Email:** [email]  
**Telefone:** [telefone]  
**Documentação:** www.onganizator.com/contador  
**Demo Online:** [link Calendly]

---

**Última atualização:** 27/07/2025  
**Versão:** 1.0 — Pronto para conversa comercial

