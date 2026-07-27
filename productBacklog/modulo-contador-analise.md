# Módulo do Contador — Análise de Maturidade e Roadmap

**Propósito:** Validar quanto da infraestrutura do ONGanizator já existe para suportar o contador e identificar gaps críticos para MVP de contato comercial com escritórios contábeis.

---

## 1. Análise do Que Já Existe

### ✅ Fundações Implementadas

#### 1.1 Sistema de Maturidade e Selos (Bronze, Prata, Ouro)

**Localização:** `apps/web/src/lib/mockData.ts` - `SELO_CRITERIOS`

**O que temos:**
- 3 níveis de certificação com critérios auditáveis:
  - **Bronze:** CNPJ ativo, certidões negativas vigentes, estatuto atualizado, 1+ projeto concluído
  - **Prata:** Bronze + 1 relatório anual + metas com indicadores (KRs)
  - **Ouro:** Prata + 2 anos de histórico + gestão financeira auditada + impacto comprovado

**Por que importa para o contador:**
- Elimina o risco de indicar uma ONG "frágil" — o selo é a prova de maturidade.
- Reduz a necessidade de due diligence manual do escritório.

**Gap identificado:**
- ❌ Falta exibição visual clara do selo no painel do contador.
- ❌ Falta checklist interativo mostrando *quais certidões* estão vencidas/próximas de vencer.

---

#### 1.2 Módulo de Contabilidade (DRE e Lançamentos)

**Localização:** `apps/web/src/app/contabilidade/page.tsx`

**O que temos:**
- Dashboard com KPIs: Total de Receitas, Total de Despesas, Saldo do Período.
- Visualização de receitas e despesas por categoria.
- Estrutura de lançamentos financeiros em `mockData.LANCAMENTOS`.
- Exportação CSV.

**Exemplo de estrutura de lançamento:**
```javascript
{
  id: "lanc-001",
  data: "2024-01-15",
  tipo: "receita",
  categoria: "Doação Lei Rouanet",
  descricao: "Aporte Empresa XYZ — Projeto Adote Nascente",
  valor: 50000,
  comprovante: "recibo-doacao-001.pdf",
  status: "validado",
}
```

**Por que importa para o contador:**
- Prova que a ONG tem rastreabilidade financeira.
- Base para gerar modelo de lançamento contábil sugerido (débito/crédito).

**Gaps identificados:**
- ❌ Não há separação entre lançamentos válidos e pendentes de validação.
- ❌ Falta campo de "Parecer Contábil" — o contador não vê recomendações de ajustes.
- ❌ Não há modelo sugerido de partidas dobradas (conta contábil origem/destino).
- ❌ Falta integração com **Lucro Real e CSLL** do cliente — dados críticos para cálculo de incentivo.

---

#### 1.3 Catálogo de Mecanismos Legais de Incentivo

**Localização:** `productBacklog/leisIncentivo.md`

**O que temos:**
Mapeamento de 8 mecanismos federais:
- Lei Rouanet (até 100% IR)
- Incentivo ao Esporte (até 1% IR PJ / 7% PF)
- FIA (até 1% IR)
- Fundo do Idoso (até 1% IR)
- PRONON (até 1% IR)
- PRONAS/PCD (até 1% IR)
- Lei Audiovisual (até 3% IR)
- Incentivo a Reciclagem (até 1% IR)

+ Placeholder para incentivos estaduais e municipais.

**Por que importa para o contador:**
- Mostra que a plataforma entende a **complexidade fiscal brasileira**.
- Base para calculadora de limite de incentivo.

**Gaps identificados:**
- ❌ Catálogo ainda tem muitos placeholders ("A confirmar", "A mapear").
- ❌ Falta integração da calculadora no painel do contador.
- ❌ Não há alertas automáticos quando limite é próximo de ser atingido.

---

#### 1.4 Sistema de Scores e Risco Reputacional

**Localização:** `apps/web/src/app/risco/page.tsx` (mockado)

**O que temos:**
- Score de maturidade por ONG (ex: 87, 74, 68).
- Conceito de nível: "referencia", "consolidado", "em_desenvolvimento", "iniciante".
- Estrutura teórica de risco (jurídico, financeiro, reputacional).

**Por que importa para o contador:**
- Sinaliza rapidamente se a ONG é "segura" para indicar aos clientes.

**Gaps identificados:**
- ❌ Score de risco não é dinâmico — não muda com novos dados de compliance.
- ❌ Falta matriz de riscos específica (certidões vencidas = ⚠️ Risco Médio).
- ❌ Não há histórico de mudanças de risco.

---

#### 1.5 Relatório Anual e Pacote de Auditoria

**Localização:** `apps/web/src/app/impacto/page.tsx` (mockado)

**O que temos:**
- Conceito de relatório consolidado por projeto.
- Campo "pacote de auditoria" no backlog (PO-016).

**Por que importa para o contador:**
- Base para gerar relatório white-label com logo do escritório.

**Gaps identificados:**
- ❌ Relatório ainda é genérico — não diferencia por mecanismo legal.
- ❌ Não há modelo de "parecer contábil" para incluir no pacote.
- ❌ White-label ainda é muito básico (só nome e cor).

---

### ❌ Gaps Críticos Identificados

#### 2.1 **AUSENTE:** Perfil "Escritório Contábil"

**Descrição do problema:**
Hoje a plataforma tem 6 personas: Advogado, Contador (individual), ONG, Investidor, Fundação, Admin. Falta um 7º perfil: **Escritório Contábil** que pode gerenciar múltiplas empresas clientes.

**O que seria necessário:**
```javascript
{
  id: "escritorio-001",
  razaoSocial: "Silva & Associados Contadores",
  cnpj: "12.345.678/0001-90",
  tipo: "escritorio_contabil",
  
  // Vinculação de empresas clientes
  empresasClientes: [
    {
      id: "emp-001",
      razaoSocial: "Empresa XYZ LTDA",
      cnpj: "98.765.432/0001-10",
      regimeTributario: "lucro_real",
      irpjEstimado2024: 500000,
      csllEstimada2024: 125000,
    },
    // ... mais empresas
  ],
  
  // Contato para vendas
  contato: {
    nome: "João Silva",
    email: "joao@silva.com.br",
    telefone: "(11) 98765-4321",
    especialidade: ["Lucro Real", "ESG", "Incentivos Fiscais"],
  }
}
```

**Impacto no MVP:**
- **CRÍTICO** — Sem isso, não é possível fazer abordagem comercial escalável.

---

#### 2.2 **AUSENTE:** Dashboard Focado em Simulação Fiscal

**Descrição do problema:**
Hoje a contabilidade mostra apenas o DRE da ONG. O contador precisa ver **quanto dinheiro dos seus clientes pode ser revertido via incentivos fiscais** com apenas 3 cliques.

**O que seria necessário:**
Uma página `/contador/simulador` com:

1. **Entrada:**
   - Seleção de cliente (dropdown das empresas vinculadas)
   - Seleção de mecanismo de incentivo (Lei Rouanet, FIA, etc.)
   - Importação/entrada manual de IRPJ e CSLL estimados

2. **Saída instantânea:**
   ```
   Lucro Real Estimado 2024: R$ 500.000
   IRPJ (15%): R$ 75.000
   CSLL (9%): R$ 45.000
   
   📊 SIMULAÇÃO DE INCENTIVOS:
   
   Lei Rouanet (até 100% dedu):        -
   FIA (até 1% IR):                    R$ 750
   Fundo Idoso (até 1% IR):            R$ 750
   Esporte (até 1% IR):                R$ 750
   
   TOTAL POTENCIAL DE DEDUÇÃO:         R$ 2.250
   
   Custo Efetivo da Doação:            R$ 2.250 (100% vai à ONG)
   ```

**Impacto no MVP:**
- **P0 CRÍTICO** — Sem isso, o contador não sente "valor imediato".

---

#### 2.3 **AUSENTE:** Checklist de Compliance com Certidões

**Descrição do problema:**
O maior medo do contador é recomendar uma ONG que, dias depois, tem uma certidão vencida ou recebe autuação fiscal. Precisa de um checklist que responda: **Essa ONG está clean agora?**

**O que seria necessário:**
Uma seção no painel do contador mostrando:

```markdown
## 📋 Checklist de Compliance — Brigadas Pantanal

### Certidões Negativas (CNDs):
- ✅ CND Federal (PGFN): Válida até 15/08/2025
- ⚠️ CND Estadual (SEFAZ MS): Vence em 3 dias (18/07/2025)
- ✅ CND Municipal (Campo Grande): Válida até 22/10/2025
- ⚠️ CND Trabalhista (TST): Vence em 10 dias (27/07/2025)

### Documentação Corporativa:
- ✅ Estatuto Social: Atualizado (15/03/2023)
- ❌ Ata de Eleição: Vence em 90 dias (25/10/2025)
- ✅ Parecer Jurídico: Último parecer 01/07/2024

### Recomendação:
🟡 ATENÇÃO: A ONG tem 2 certidões vencendo nos próximos 15 dias.
Recomendação: Contatar ONG antes de comprometer aporte.
```

**Impacto no MVP:**
- **P0 CRÍTICO** — Reduz drasticamente o risco percebido.

---

#### 2.4 **AUSENTE:** Emissão de Recibo de Doação Formalizado

**Descrição do problema:**
Hoje não há geração de documento oficial (recibo de doação) que comprove o aporte. O contador precisa enviar esse documento para o departamento fiscal do cliente com confiança de que ele é válido.

**O que seria necessário:**
Componente que gera e exporta PDF com:

```
RECIBO DE DOAÇÃO PERSONALIZADO

Projeto: Adote uma Nascente
ONG: Instituto Pantanal Vivo (CNPJ 00.000.001/0001-01)
Doador: Empresa XYZ LTDA (CNPJ 98.765.432/0001-10)
Mecanismo: Doação Direta (Artigo 46 da Lei 8.313/1991)
Valor: R$ 50.000,00
Data: 15 de Janeiro de 2024
Comprovante de Transferência: [Upload/anexar TED]

Pela presente, a ONG Instituto Pantanal Vivo reconhece ter recebido
a doação acima, a ser aplicada no projeto Adote uma Nascente.

Assinado digitalmente por: [e-signature]
Data: 15/01/2024

Válido para fins de declaração de Imposto de Renda.
```

**Impacto no MVP:**
- **P1 CRÍTICO** — Sem isso, o contador não consegue formalizar a operação.

---

#### 2.5 **AUSENTE:** Modelo Sugerido de Lançamento Contábil

**Descrição do problema:**
Depois de receber o recibo, o contador precisa saber **exatamente como lançar no ERP** (que contas usar, débito vs crédito, etc.). Hoje isso requer pesquisa manual.

**O que seria necessário:**
Na seção de Contabilidade da ONG, exibir sugestão de partidas dobradas:

```markdown
## 📝 Sugestão de Lançamento Contábil

### Para a ONG:
Débito: 1.1.1.01 — Bancos
Crédito: 3.2.1.01 — Receita de Doação (Lei Rouanet)
Valor: R$ 50.000,00
Descrição: Recebimento de doação — Projeto Adote Nascente
Comprovante: Recibo de Doação + TED

### Para o Doador (Empresa Cliente):
Débito: 6.9.9.01 — Despesas com Doações Dedutíveis (ou Programa de Incentivo)
Crédito: 1.1.1.01 — Bancos
Valor: R$ 50.000,00
Descrição: Doação para Projeto Adote Nascente (ONG Pantanal Vivo)
Comprovante: Recibo de Doação + Aprovação em Diário Oficial

**Nota:** Consulte seu sistema contábil para códigos específicos.
```

**Impacto no MVP:**
- **P1 IMPORTANTE** — Economiza ~30 min de trabalho por lançamento.

---

#### 2.6 **AUSENTE:** Relatório White-Label com Logo do Escritório

**Descrição do problema:**
Hoje o contador vê um relatório da plataforma. Ele precisa entregar um relatório **com a marca dele** ao cliente final (CEO da empresa doadora). Isso o posiciona como consultor de valor, não só como "usuário de um software".

**O que seria necessário:**
- Campo de upload de logo do escritório no perfil.
- Opção "Exportar com minha marca" no relatório anual.
- PDF customizado com:
  - Logo do escritório no topo
  - Rodapé com contato do contador
  - Cores da paleta do escritório
  - Parecer assinado pelo contador

**Impacto no MVP:**
- **P1 IMPORTANTE** — Diferencia a conversa comercial.

---

#### 2.7 **AUSENTE:** Dashboard de Alertas de Compliance

**Descrição do problema:**
O contador não quer perder uma venda porque uma certidão venceu silenciosamente. Precisa de notificações proativas.

**O que seria necessário:**
- Badge no topo da página: "⚠️ 3 ONGs com compliance em risco"
- Notificação via email (opcional): "CND da ONG X vence em 7 dias"
- Filtro na busca: "Mostrar só ONGs com compliance 100% em dia"

**Impacto no MVP:**
- **P2 IMPORTANTE** — Escalabilidade operacional do contador.

---

## 2. Checklist de Validação do MVP Antes de Contato Comercial

Para que você possa abordar os primeiros escritórios contábeis com confiança, valide essas 7 perguntas:

| # | Pergunta | Status | Ação |
|---|----------|--------|------|
| 1 | Consigo criar um perfil "Escritório Contábil" e vincular empresas clientes? | ❌ NÃO | **IMPLEMENTAR: Perfil + modelo de dados** |
| 2 | O contador consegue simular em <30s quanto de IR pode economizar com doações? | ❌ NÃO | **IMPLEMENTAR: Dashboard `/contador/simulador`** |
| 3 | Existe um botão para visualizar compliance da ONG (certidões vigentes)? | ⚠️ PARCIAL | **REFINAR: Checklist visual de CNDs** |
| 4 | O contador consegue exportar um recibo de doação formalizado em PDF? | ❌ NÃO | **IMPLEMENTAR: Gerador de recibo** |
| 5 | Sistema sugere o lançamento contábil (débito/crédito) pronto para copiar? | ❌ NÃO | **IMPLEMENTAR: Template de partidas dobradas** |
| 6 | O relatório pode ser exportado com o logo/marca do escritório? | ⚠️ PARCIAL | **REFINAR: White-label completo** |
| 7 | Existe matriz de risco dinâmica (certidões vencidas = ⚠️ médio risco)? | ❌ NÃO | **IMPLEMENTAR: Scoring automático de compliance** |

---

## 3. Roadmap Recomendado para MVP de Contato Comercial

### Fase 1: Fundações (Semana 1-2)
**Objetivo:** Construir a base estrutural mínima.

- [ ] Criar perfil "Escritório Contábil" com associação de empresas clientes
- [ ] Expandir mockData para incluir escritórios e empresas (ex: 3 escritórios, 12 empresas)
- [ ] Criar rota `/contador/dashboard` com redirecionamento automático
- [ ] Estrutura de dados para IRPJ/CSLL do cliente

**Saída esperada:** Um contador consegue fazer login e ver suas empresas clientes.

---

### Fase 2: Simulador Fiscal (Semana 2-3)
**Objetivo:** Mostrar "valor imediato" em <1 minuto.

- [ ] Implementar página `/contador/simulador` com:
  - Seleção de cliente
  - Seleção de mecanismo legal
  - Entrada de IRPJ/CSLL (ou importação CSV)
  - Cálculo automático de potencial de dedução
  - Exportação de simulação em PDF

**Saída esperada:** Contador vê "R$ 2.250 potencial de dedução fiscal" e quer continuar explorando.

---

### Fase 3: Compliance & Certidões (Semana 3-4)
**Objetivo:** Eliminar o maior medo (risco reputacional).

- [ ] Criar seção de Compliance no painel da ONG com:
  - Status de cada CND (Federal, Estadual, Municipal, Trabalhista)
  - Data de vencimento com indicador visual
  - Recomendações de ação
  - Score de compliance (100%, 80%, 60%, etc.)

- [ ] Integrar score de compliance no score geral de risco

**Saída esperada:** "Essa ONG está 100% clean? Sim/Não/Atenção."

---

### Fase 4: Formalização de Operações (Semana 4-5)
**Objetivo:** Permitir fechamento da venda.

- [ ] Implementar gerador de Recibo de Doação em PDF
- [ ] Adicionar seção "Lançamento Sugerido" no painel de Contabilidade
- [ ] Exportar parecer contábil básico

**Saída esperada:** "Posso enviar um recibo profissional para o cliente?"

---

### Fase 5: White-Label (Semana 5-6)
**Objetivo:** Posicionar o contador como consultor.

- [ ] Permitir upload de logo do escritório
- [ ] Customizar relatório anual com marca
- [ ] Adicionar rodapé com contato do contador

**Saída esperada:** Relatório sai com marca do escritório.

---

## 4. Estratégia de Abordagem Comercial

### 4.1 Validação Interna (Sprint 0)

Antes de contatar qualquer escritório, valide internamente:

1. **Roteiro de Demo Executivo (15 min):**
   - Login como Contador
   - Simulador: "Com 5 empresas clientes, vocês ganham R$ 15k em potencial de dedução por ano"
   - Compliance: "Todas as ONGs em dia? Sim — nenhuma ação requerida"
   - Recibo: "Exporta em PDF em 2 cliques"
   - White-label: "Com sua marca"

2. **Proof of Concept com 1 Contador Piloto:**
   - Selecione 1 escritório conhecido na sua rede
   - Cadastre 5 de suas empresas clientes ficticiamente
   - Teste o fluxo completo
   - Colha feedback: "O que faz sentido? O que falta?"

3. **Validação de Dados:**
   - Confirme que as 8 leis de incentivo estão corretas
   - Verifique fórmulas de cálculo (1% de IR não é 1% do Lucro Real)
   - Teste exportação de PDF em diferentes navegadores

---

### 4.2 Abordagem com Escritórios (Semana 6+)

**Perfil ideal do primeiro contato:**
- Escritório médio-grande (50+ colaboradores)
- Atende 50+ clientes em Lucro Real
- Localizado em hub econômico (SP, BH, Rio, Curitiba)
- Já menciona "ESG" ou "sustentabilidade" no site

**Mensagem de abordagem:**

> Olá [Nome do Contador/Sócio],
> 
> Vejo que seu escritório atende empresas de médio e grande porte na região, muitas delas em regime de Lucro Real.
> 
> Estamos validando uma plataforma que **automatiza o mapeamento de incentivos fiscais para as empresas dos seus clientes**, conectando-as a projetos de impacto social verificados e auditados.
> 
> A ideia é simples: **se um cliente seu tem R$ 500k de Lucro Real, ele pode repassar até R$ 2-5k via incentivos fiscais (Lei Rouanet, FIA, Esporte, etc.) com zero custo contábil adicional**. E mais: nós garantimos que a ONG receptora tem 100% de compliance fiscal (certidões negativas, documentação em dia).
> 
> Gostaria de agendar 20 minutos para apresentar como o software funciona e qual o potencial de receita adicional para o seu escritório (ou para seus clientes, dependendo do modelo).
> 
> Estariam disponíveis esta semana?

---

### 4.3 Validação de Interesse

**Sinais verdes após a conversa:**
- ✅ "Meus clientes sempre perguntam como fazer doações dedutíveis"
- ✅ "A gente já atende ONGs, mas não sabemos validar compliance"
- ✅ "Quantas horas isso economiza por operação?"

**Sinais de alerta:**
- 🔴 "Não trabalhamos com ONGs"
- 🔴 "Nossas doações são operacionalizadas por outra área"
- 🔴 "Já temos um software interno"

---

### 4.4 Próximos Passos Pós-Conversa

Se há interesse:

1. **Enviar acesso à demo** (contador + 3 empresas fictícias pré-carregadas)
2. **Agendar teste prático** (30 min com departamento fiscal do escritório)
3. **Apresentar modelo de negócio** (SaaS por contador, por empresa, por transação?)
4. **Coletar feedback** via formulário estruturado

---

## 5. Prototipagem e Roadmap Técnico

### Histórias de Usuário para Implementação

#### HU-001: Perfil Escritório Contábil
**Como:** Contador de um escritório  
**Quero:** Criar um perfil "Escritório" e vincular minhas empresas clientes  
**Para que:** Possa gerenciar simulações e compliance de todos os clientes em um só lugar

**Criterios de aceite:**
- [ ] Nova rota `/contador/cadastro-escritorio` com form de razão social, CNPJ, contato
- [ ] Dashboard `/contador/dashboard` exibe lista de empresas vinculadas
- [ ] Modelo de dados: `Escritorio` com relação 1:N para `EmpresasClientes`
- [ ] Cada empresa cliente tem campos: razaoSocial, CNPJ, regimeTributario, irpjEstimado

---

#### HU-002: Simulador Fiscal
**Como:** Contador  
**Quero:** Simular quanto de incentivo fiscal um cliente pode gerar  
**Para que:** Possa oferecer uma vantagem fiscal concreta na próxima reunião de vendas

**Criterios de aceite:**
- [ ] Rota `/contador/simulador` com select de cliente
- [ ] Form: mecanismo legal + IRPJ/CSLL
- [ ] Cálculo automático: limite de dedução por mecanismo
- [ ] Exibição clara: "Potencial de dedução: R$ X" + "Custo efetivo: R$ Y"
- [ ] Botão "Exportar Simulação" em PDF

---

#### HU-003: Checklist de Compliance
**Como:** Contador  
**Quero:** Ver rapidamente se uma ONG tem compliance em dia  
**Para que:** Possa confiar em recomendá-la ao meu cliente

**Criterios de aceite:**
- [ ] Painel de Compliance na página da ONG com:
  - CND Federal (status + data vencimento)
  - CND Estadual
  - CND Municipal
  - CND Trabalhista
- [ ] Indicadores visuais: ✅ Verde (>30 dias), ⚠️ Amarelo (7-30 dias), ❌ Vermelho (<7 dias)
- [ ] Score de Compliance: % = (certidões válidas / total) * 100

---

#### HU-004: Recibo de Doação
**Como:** Contador  
**Quero:** Exportar um recibo formalizado da doação em PDF  
**Para que:** Possa enviá-lo ao departamento fiscal do cliente

**Criterios de aceite:**
- [ ] Botão "Gerar Recibo" na seção de Contabilidade
- [ ] PDF contém: ONG, Doador, Mecanismo, Valor, Data, Assinatura digital
- [ ] Arquivo tem nomenclatura padrão: `recibo-{ongId}-{empresaId}-{data}.pdf`

---

#### HU-005: Lançamento Sugerido
**Como:** Contador  
**Quero:** Ver a sugestão de débito/crédito já pronta para copiar-colar  
**Para que:** Não tenha que pesquisar qual conta usar

**Criterios de aceite:**
- [ ] Na seção de Contabilidade, exibir "Sugestão de Lançamento"
- [ ] Formato: "Débito: {conta} / Crédito: {conta} / Descrição"
- [ ] Dinâmico conforme mecanismo (Rouanet, FIA, Esporte, etc.)
- [ ] Botão "Copiar para Clipboard"

---

## 6. Dados Mock Necessários

Para que o MVP funcione, adicione ao mockData.ts:

```javascript
export const ESCRITORIOS = [
  {
    id: "escritorio-001",
    razaoSocial: "Silva & Associados Contadores",
    cnpj: "12.345.678/0001-90",
    estado: "SP",
    cidade: "São Paulo",
    contato: {
      nome: "João Silva",
      email: "joao@silva.com.br",
      telefone: "(11) 98765-4321",
    },
    logo: null, // URL para upload depois
    empresasClientesIds: ["emp-001", "emp-002", "emp-003"],
  },
];

export const EMPRESAS_CLIENTES = [
  {
    id: "emp-001",
    razaoSocial: "Empresa XYZ LTDA",
    cnpj: "98.765.432/0001-10",
    regimeTributario: "lucro_real",
    irpjEstimado2024: 500000,
    csllEstimada2024: 125000,
    escritorioId: "escritorio-001",
  },
  // ... mais 2-3 empresas por escritório
];

export const COMPLIANCE_CERTIDOES = [
  {
    id: "cert-001",
    ongId: "org-001",
    tipo: "cnd_federal",
    emitidaEm: "2024-01-15",
    validaAtE: "2025-07-15",
    status: "ativo",
    comprovante: "cnd-federal-org-001.pdf",
  },
  // ... mais certidões
];
```

---

## 7. Métricas de Sucesso para MVP

| Métrica | Meta | Validação |
|---------|------|-----------|
| Tempo para simular incentivo fiscal | <1 minuto | Timer na página |
| Clareza de compliance (sem dúvidas) | 100% contador entende | Feedback qualitativo |
| Exportação de recibo em PDF | Sem erros | Teste funcional |
| White-label funciona | Logo aparece no PDF | Screenshot |
| Escritório consegue gerenciar 5+ empresas | Sem lag/erro | Load testing |

---

## 8. Conclusão e Recomendação

### Estado Atual (Hoje):
✅ Fundações sólidas: selos, contabilidade, mecanismos legais, scores.  
❌ Experiência focada em ONG/Advogado, não em Contador.  
❌ Muitos gaps para MVP comercial com escritórios.

### Recomendação:
**Cronograma: 4-6 semanas até Contato Comercial com Escritórios**

1. **Semana 1-2:** Perfil Escritório + Simulador (P0)
2. **Semana 2-3:** Compliance (P0)
3. **Semana 3-4:** Recibo + Lançamento (P1)
4. **Semana 4-5:** White-label + Refinamentos (P1)
5. **Semana 5-6:** Validação com 1 escritório piloto
6. **Semana 6+:** Abordagem comercial escalada

### Próximo Passo:
1. Priorizar HU-001 (Perfil Escritório) — bloqueador de tudo.
2. Definir modelo de negócio (SaaS? Por transação?).
3. Recrutar 1 contador/escritório piloto para feedback contínuo.

---

**Documento vivo.** Revisar a cada 2 sprints ou quando houver mudança de escopo.

**Última atualização:** 27/07/2025  
**Responsável:** PO ONGanizator  
**Status:** Pronto para roadmap em sprint planning
