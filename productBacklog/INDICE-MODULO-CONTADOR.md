# ONGanizator: Módulo Contador — Documentação Completa

**Criado em:** 27/07/2025  
**Versão:** 1.0  
**Status:** Pronto para Sprint Planning + Abordagem Comercial  

---

## 📚 Índice de Documentos

Esta documentação contém **3 documentos integrados** que cobrem todas as dimensões do módulo contador:

### 1. 📊 [Análise de Maturidade e Roadmap](modulo-contador-analise.md)
**Para:** PO, Estratégia, Arquitetura  
**Contém:**
- Análise detalhada do que JÁ existe na plataforma
- Mapeamento de gaps críticos (7 ausências)
- Checklist MVP (7 perguntas validação)
- Roadmap recomendado em 5 fases
- Histórias de usuário (HU-001 a HU-005)
- Dados mock necessários
- Métricas de sucesso

**Tempo de leitura:** 25 min  
**Ação:** Validar com PO que prioridades estão corretas

---

### 2. 🚀 [Pitch Executivo para Contadores](pitch-contador-executivo.md)
**Para:** Vendas, Marketing, Abordagem Comercial  
**Contém:**
- Problema + Solução em 3 frases
- Ganha de tempo (tabela comparativa)
- 6 funcionalidades principais (detalhadas)
- 3 modelos de negócio propostos
- 2 casos de uso reais com ROI
- Próximos 30 dias (roadmap comercial)
- FAQ com 4 perguntas mais comuns

**Tempo de leitura:** 15 min  
**Ação:** Compartilhar com primeira abordagem ou usar em conversa Zoom

---

### 3. 🔧 [Sprint Zero: Implementação Rápida](sprint-zero-contador.md)
**Para:** Desenvolvimento, Tech Lead, Frontend  
**Contém:**
- Checklist detalhado de todas as tasks (4 semanas)
- Cada task com tempo estimado, arquivos e código base
- Dependências e instalações necessárias
- Timeline de execução (15.25 horas total)
- Critério de sucesso e QA
- Git branches e commits recomendados

**Tempo de leitura:** 30 min  
**Ação:** Usar como roadmap técnico para sprint

---

## 🎯 Guia de Uso Por Papel

### 👨‍💼 **Se você é PO / Estratégia:**

1. Ler: [Análise de Maturidade](modulo-contador-analise.md) — Seção 1 (O que Existe) + Seção 2 (Gaps)
2. Validar: Checklist MVP (Seção 2) com stakeholders
3. Priorizar: Fases 1-5 do Roadmap (Seção 3)
4. Organizar: Backlog com histórias de usuário (Seção 5)

**Tempo:** 45 min  
**Saída esperada:** Priorização clara e consenso em roadmap

---

### 💰 **Se você é Vendas / Marketing:**

1. Ler: [Pitch Executivo](pitch-contador-executivo.md) — Tudo
2. Customizar: Mensagem de abordagem com dados reais (nomes, escritórios locais)
3. Usar: Casos de Uso Reais como exemplos em conversa
4. Preparar: FAQ para objeções comuns
5. Agendar: Demo Zoom usando roteiro de 20 min (seção "Validação Interna")

**Tempo:** 30 min  
**Saída esperada:** Pitch pronto e FAQ anotado

---

### 🛠️ **Se você é Developer / Tech Lead:**

1. Ler: [Sprint Zero](sprint-zero-contador.md) — Tudo
2. Ler: [Análise](modulo-contador-analise.md) — Seção 5 (Histórias de Usuário)
3. Clonar branch: `feature/modulo-contador`
4. Seguir tasks semana por semana (15.25 horas = ~4 dias)
5. Executar QA (Checklist de Verificação)

**Tempo:** 45 min (planejamento) + 20 horas (implementação)  
**Saída esperada:** MVP funcional pronto para demo

---

### 👤 **Se você é um Contador (Teste Piloto):**

1. Ler: [Pitch Executivo](pitch-contador-executivo.md) — Seções "Problema", "Solução", "Funcionalidades"
2. Assistir: Demo de 20 min com time ONGanizator
3. Explorar: Acesso à demo (7 dias)
4. Testar: Simulador com dados de seus clientes reais
5. Feedback: Preencher formulário de validação

**Tempo:** 45 min (leitura) + 60 min (demo + teste)  
**Saída esperada:** Validação de valor + feedback estruturado

---

## 📈 Fluxo de Execução Recomendado

```mermaid
graph LR
    A["Sprint Planning<br/>(27-28 jul)"] --> B["Sprint 0 Dev<br/>(29 jul - 9 ago)<br/>15.25h"]
    B --> C["QA Interno<br/>(10-11 ago)"]
    C --> D["Demo c/ 1<br/>Contador Piloto<br/>(12 ago)"]
    D --> E["Feedback &<br/>Refinamentos<br/>(13-16 ago)"]
    E --> F["Primeiro Contato<br/>Comercial<br/>(19 ago)"]
    F --> G["Abordagem<br/>em Escala<br/>(23 ago+)"]
    
    style A fill:#ffeb3b
    style B fill:#2196f3
    style C fill:#4caf50
    style D fill:#ff9800
    style E fill:#f44336
    style F fill:#9c27b0
    style G fill:#673ab7
```

---

## ✅ Checklist Pré-Execução

Antes de começar a implementação, valide:

### Alinhamento Estratégico
- [ ] PO validou roadmap em 5 fases
- [ ] Stakeholders aprovaram prioridades
- [ ] Modelo de negócio foi definido (SaaS? Por transação?)
- [ ] Jurídico confirmou regras de cálculo de incentivos

### Preparação de Dados
- [ ] Dados de incentivos fiscais estão atualizados em `leisIncentivo.md`
- [ ] mockData.ts foi expandido com escritórios + empresas clientes
- [ ] 3+ conjuntos de certidões mockados para teste de compliance

### Preparação Técnica
- [ ] Repository remoto sincronizado
- [ ] Branch `feature/modulo-contador` criada
- [ ] Dependências definidas (`html2pdf`? `react-pdf`?)
- [ ] Design system validado para novos componentes

### Preparação Comercial
- [ ] Lista de 10 primeiros contadores para abordagem
- [ ] Roteiro de demo de 20 min testado internamente
- [ ] FAQ preparado em documento compartilhado
- [ ] Modelo de Calendly para agendamentos criado

---

## 🚨 Riscos Identificados & Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|--------|-----------|
| Regras de cálculo incorretas → Glosa Receita | Média | Alto | Validação com contador experiente |
| PDF não funciona em produção | Baixa | Médio | Testar em +3 navegadores |
| Contador piloto não consegue usar | Média | Alto | Fazer UX walkthrough antes |
| Dados mock não refletem realidade | Alta | Médio | Coletar dados reais ao iniciar B2B |
| Escopo creep (pede integração com ERP) | Alta | Médio | Deixar claro MVP não tem integração |

---

## 💰 Impacto Financeiro Esperado

### Investimento
- **Dev:** 15.25 horas × R$ 150/hora = R$ 2.288
- **PM/QA:** 8 horas × R$ 120/hora = R$ 960
- **Vendas (abordagem):** 16 horas × R$ 100/hora = R$ 1.600
- **Total:** ~R$ 4.850

### Retorno (Conservador)
- **Contadores Adquiridos (Ano 1):** 15 (assumindo 15% de conversão)
- **Preço Unitário:** R$ 249/mês (SaaS)
- **Receita Anual:** 15 × 12 × R$ 249 = **R$ 44.820**

**Payback:** ~1.3 meses

### Retorno (Otimista)
- **Contadores Adquiridos (Ano 1):** 50 (network effect + referências)
- **Receita Anual:** 50 × 12 × R$ 249 = **R$ 149.400**

**Payback:** <1 mês

---

## 📞 Responsabilidades

| Rol | Responsável | Contato |
|-----|-------------|---------|
| **PO / Estratégia** | [Nome] | [email] |
| **Tech Lead / Dev** | [Nome] | [email] |
| **Design** | [Nome] | [email] |
| **Vendas / Account Manager** | [Nome] | [email] |
| **Contador Piloto** | [Nome] | [email] |

---

## 📅 Timeline Geral

| Data | Milestone | Status |
|------|-----------|--------|
| 27-28 jul | Sprint Planning + Alinhamento | ⏳ |
| 29 jul - 9 ago | Desenvolvimento Sprint 0 | ⏳ |
| 10-11 ago | QA Interno | ⏳ |
| 12 ago | Demo c/ 1 Contador Piloto | ⏳ |
| 13-16 ago | Refinamentos | ⏳ |
| **19 ago** | **1º Contato Comercial** | ⏳ |
| 23 ago+ | Abordagem em Escala | ⏳ |

---

## 🎓 Treinamento Necessário

Antes de abordagem comercial, todos os stakeholders devem assistir:

1. **Contador:** Como a plataforma funciona (20 min)
2. **Desenvolvimento:** Roadmap técnico (30 min)
3. **Vendas:** Pitch + Objeções (45 min)
4. **PO:** Estratégia geral (30 min)

**Total:** 2 horas de alinhamento

---

## 📖 Referências Externas

### Legislação Brasileira
- Lei 8.313/1991 (Lei Rouanet)
- Lei 11.438/2006 (Incentivo ao Esporte)
- Lei 8.069/1990 (ECA / FIA)
- Lei 12.213/2010 (Fundo do Idoso)
- Lei 12.715/2012 (PRONON / PRONAS)

### Ferramentas Recomendadas
- [Portal do Incentivo](https://www.portaldoincentivo.org) — Base de incentivos
- [CNPJ Livre](https://cnpj.biz) — Validação de CNPJ/Certidões
- [Jus Brasil](https://www.jusbrasil.com.br) — Legislação atualizada

---

## 🔄 Versioning & Mudanças

**Versão 1.0 (27/07/2025):**
- Documentação inicial completa
- 3 documentos: Análise + Pitch + Sprint Zero
- Roadmap 4-6 semanas

**Próximas Versões:**
- v1.1 (post-piloto): Incorporar feedback do contador piloto
- v1.2 (post-MVU): Incluir dados reais de legislação + certidões
- v2.0 (produção): Integração com APIs reais + banco de dados

---

## 🚀 Próximo Passo

> **DATA:** Agende Sprint Planning para **27 ou 28 de julho**
>
> **AGENDA:**
> 1. Apresentar 3 documentos (15 min)
> 2. Validar prioridades (20 min)
> 3. Confirmar recursos/pessoas (15 min)
> 4. Definir model de negócio final (15 min)
> 5. Kick-off Sprint 0 (10 min)
>
> **SAÍDA:** Backlog priorizado + Dev começando segunda-feira 29/07

---

## ❓ Perguntas Frequentes

**P: Quanto tempo até estar pronto para vender?**  
R: MVP em 4-6 semanas. Pronto para 1º contato comercial (19 ago).

**P: Preciso de backend/API?**  
R: MVP usa mock local. Backend/API é roadmap Q4 2025.

**P: Como vou ganhar dinheiro com isso?**  
R: SaaS por contador (R$ 249/mês) ou por transação (R$ 50/recibo). Validar com piloto.

**P: E se o contador disser que não funcionou?**  
R: Feedback é ouro. Refinar antes de escalar. MVP é para validar, não para vender "pronto".

---

## 📝 Documento Vivo

Esta é a documentação **canônica** do módulo contador. Atualizar a cada:
- ✏️ 2 sprints de desenvolvimento
- ✏️ Novo contato comercial relevante
- ✏️ Mudança de prioridades do PO

**Última revisão:** 27/07/2025  
**Próxima revisão programada:** 10/08/2025 (pós-QA)

---

**Pronto para começar? → Agenda Sprint Planning para 27/07/2025** 🚀
