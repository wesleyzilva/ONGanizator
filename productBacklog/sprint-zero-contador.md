# Sprint Zero: Implementação Rápida do Módulo Contador

**Objetivo:** Listar em detalhes EXATAMENTE o que codificar para ter um MVP funcional em 4 semanas.

**Prioridade:** P0 = Bloqueador | P1 = Importante | P2 = Nice to have

---

## 📋 Checklist de Implementação

### SEMANA 1: Estrutura Base (Escritório Contábil)

#### Task 1.1: Criar Modelo de Dados para Escritório [P0]
- [ ] Adicionar tipo `EscritorioContabil` ao `packages/shared/src/index.ts`
- [ ] Estrutura:
  ```typescript
  export interface EscritorioContabil {
    id: string;
    razaoSocial: string;
    cnpj: string;
    estado: string;
    cidade: string;
    contato: {
      nome: string;
      email: string;
      telefone: string;
      especialidades: string[]; // ["Lucro Real", "ESG", "Incentivos Fiscais"]
    };
    logoUrl?: string;
    dataCadastro: string;
  }
  ```

**Tempo estimado:** 30 min  
**Arquivos:** `packages/shared/src/index.ts`

---

#### Task 1.2: Criar Modelo de Dados para Empresa Cliente [P0]
- [ ] Adicionar tipo `EmpresaCliente` ao `packages/shared/src/index.ts`
- [ ] Estrutura:
  ```typescript
  export interface EmpresaCliente {
    id: string;
    escritorioId: string;
    razaoSocial: string;
    cnpj: string;
    regimeTributario: "lucro_real" | "lucro_presumido" | "simples";
    irpjEstimado: number; // em reais
    csllEstimada: number; // em reais
    dataCadastro: string;
  }
  ```

**Tempo estimado:** 20 min  
**Arquivos:** `packages/shared/src/index.ts`

---

#### Task 1.3: Expandir mockData.ts com Escritórios [P0]
- [ ] Adicionar array `ESCRITORIOS` com 3 exemplos
- [ ] Adicionar array `EMPRESAS_CLIENTES` com 10 exemplos (3-4 por escritório)
- [ ] Exemplo:
  ```javascript
  export const ESCRITORIOS = [
    {
      id: "esc-001",
      razaoSocial: "Silva & Associados Contadores",
      cnpj: "12.345.678/0001-90",
      estado: "SP",
      cidade: "São Paulo",
      contato: {
        nome: "João Silva",
        email: "joao@silva.com.br",
        telefone: "(11) 98765-4321",
        especialidades: ["Lucro Real", "ESG", "Incentivos Fiscais"],
      },
    },
    // ... 2 mais
  ];
  
  export const EMPRESAS_CLIENTES = [
    {
      id: "emp-001",
      escritorioId: "esc-001",
      razaoSocial: "Empresa XYZ LTDA",
      cnpj: "98.765.432/0001-10",
      regimeTributario: "lucro_real",
      irpjEstimado: 500000,
      csllEstimada: 125000,
      dataCadastro: "2024-01-01",
    },
    // ... 9 mais
  ];
  ```

**Tempo estimado:** 45 min  
**Arquivos:** `apps/web/src/lib/mockData.ts`

---

#### Task 1.4: Criar Rota /contador/dashboard [P0]
- [ ] Nova pasta: `apps/web/src/app/contador/`
- [ ] Novo arquivo: `apps/web/src/app/contador/page.tsx` (substituir `contabilidade`)
- [ ] Exibir:
  - Saudação: "Bem-vindo, João Silva (Silva & Associados)"
  - Card: "Empresas Clientes: 10"
  - Card: "Potencial Anual de Dedução Fiscal: R$ 15.250"
  - Tabela com colunas:
    - Empresa (nome)
    - Regime (Lucro Real/Presumido)
    - IRPJ Estimado
    - Potencial de Incentivo (calculado automaticamente)
    - Ação (botão "Simular")

**Tempo estimado:** 1.5 horas  
**Arquivos:** `apps/web/src/app/contador/page.tsx`, `apps/web/src/components/layout/` (se novo header)

**Código base:**
```tsx
import { ESCRITORIOS, EMPRESAS_CLIENTES } from '@/lib/mockData';

export default function ContadorDashboard() {
  const escritorioId = "esc-001"; // Mock: usuário logado
  const escritorio = ESCRITORIOS.find(e => e.id === escritorioId);
  const empresas = EMPRESAS_CLIENTES.filter(e => e.escritorioId === escritorioId);
  
  const potencialTotal = empresas.reduce((sum, e) => {
    return sum + (e.irpjEstimado * 0.01); // simplificado: 1% do IRPJ
  }, 0);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1>Dashboard Contador</h1>
      <p>Bem-vindo, {escritorio?.contato.nome}</p>
      
      {/* Cards de KPI */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card p-4 bg-blue-50">
          <p className="text-xs text-blue-600 font-bold">EMPRESAS CLIENTES</p>
          <p className="text-2xl font-bold text-blue-900">{empresas.length}</p>
        </div>
        <div className="card p-4 bg-green-50">
          <p className="text-xs text-green-600 font-bold">POTENCIAL ANUAL</p>
          <p className="text-2xl font-bold text-green-900">
            R$ {potencialTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}
          </p>
        </div>
      </div>
      
      {/* Tabela de empresas */}
      <table className="w-full">
        <thead>
          <tr>
            <th>Empresa</th>
            <th>Regime</th>
            <th>IRPJ Estimado</th>
            <th>Potencial</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          {empresas.map(e => (
            <tr key={e.id}>
              <td>{e.razaoSocial}</td>
              <td>{e.regimeTributario}</td>
              <td>R$ {e.irpjEstimado.toLocaleString('pt-BR')}</td>
              <td>R$ {(e.irpjEstimado * 0.01).toLocaleString('pt-BR')}</td>
              <td><button>Simular</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

### SEMANA 2: Simulador Fiscal

#### Task 2.1: Criar Componente de Calculadora de Incentivos [P0]
- [ ] Novo arquivo: `apps/web/src/lib/calculadora.ts`
- [ ] Função: `calcularIncentivos(irpjEstimado: number): MecanismoIncentivo[]`
- [ ] Retorna array com potencial de cada mecanismo:
  ```typescript
  interface MecanismoIncentivo {
    nome: string; // "Lei Rouanet", "FIA", etc.
    percentualMax: number; // 1, 3, 100, etc.
    potencial: number; // em reais
    documentosObrigatorios: string[];
  }
  ```

**Tempo estimado:** 1 hora  
**Arquivos:** `apps/web/src/lib/calculadora.ts`

**Lógica:**
```typescript
export const MECANISMOS = [
  { nome: "FIA", percentualMax: 1, idNota: "fia" },
  { nome: "Fundo Idoso", percentualMax: 1, idNota: "idoso" },
  { nome: "Lei Rouanet", percentualMax: 100, idNota: "rouanet" },
  { nome: "Esporte", percentualMax: 1, idNota: "esporte" },
  { nome: "PRONON", percentualMax: 1, idNota: "pronon" },
  { nome: "PRONAS", percentualMax: 1, idNota: "pronas" },
  { nome: "Audiovisual", percentualMax: 3, idNota: "audiovisual" },
  { nome: "Reciclagem", percentualMax: 1, idNota: "reciclagem" },
];

export function calcularIncentivos(irpjEstimado: number): MecanismoIncentivo[] {
  return MECANISMOS.map(mec => ({
    nome: mec.nome,
    percentualMax: mec.percentualMax,
    potencial: (irpjEstimado * mec.percentualMax) / 100,
    documentosObrigatorios: obterDocumentosObrigatorios(mec.idNota),
  }));
}
```

---

#### Task 2.2: Criar Página /contador/simulador [P0]
- [ ] Novo arquivo: `apps/web/src/app/contador/simulador/page.tsx`
- [ ] Form com 3 campos:
  1. Dropdown: "Selecione Empresa Cliente"
  2. Input: "IRPJ Estimado (R$)" — pre-filled com valor da empresa
  3. Dropdown: "Mecanismo de Incentivo" (select múltiplo ou individual)

- [ ] Botão: "Calcular Incentivos"
- [ ] Resultado:
  - Tabela com colunas: Mecanismo | % Máximo | Potencial | Documentos
  - Card destacado: "TOTAL POTENCIAL: R$ XXXX"
  - Botão: "Exportar Simulação (PDF)"

**Tempo estimado:** 2 horas  
**Arquivos:** `apps/web/src/app/contador/simulador/page.tsx`

---

#### Task 2.3: Integrar Calculadora na Página [P0]
- [ ] Importar função `calcularIncentivos` de `apps/web/src/lib/calculadora.ts`
- [ ] No clique de "Calcular", executar função e exibir resultado
- [ ] Validação: se IRPJ = 0, mostrar mensagem "Preencha o valor de IRPJ"

**Tempo estimado:** 45 min

---

### SEMANA 3: Compliance & Validação

#### Task 3.1: Criar Modelo de Dados para Certidões [P0]
- [ ] Adicionar tipo `ComplianceCertidao` ao `packages/shared/src/index.ts`
- [ ] Estrutura:
  ```typescript
  export interface ComplianceCertidao {
    id: string;
    ongId: string;
    tipo: "cnd_federal" | "cnd_estadual" | "cnd_municipal" | "cnd_trabalhista" | "estatuto" | "ata_diretoria";
    emitidaEm: string; // YYYY-MM-DD
    validaAte: string; // YYYY-MM-DD
    status: "ativo" | "vencido" | "proxximo_vencer"; // "proxximo_vencer" = <30 dias
    comprovante?: string; // URL do PDF
    notas?: string;
  }
  ```

**Tempo estimado:** 20 min

---

#### Task 3.2: Expandir mockData.ts com Certidões [P0]
- [ ] Adicionar array `COMPLIANCE_CERTIDOES` com 4-5 certidões por ONG
- [ ] Garantir que algumas estejam "proxximo_vencer" (teste do alerta)
- [ ] Exemplo:
  ```javascript
  export const COMPLIANCE_CERTIDOES = [
    {
      id: "cert-001",
      ongId: "org-001", // Pantanal Vivo
      tipo: "cnd_federal",
      emitidaEm: "2024-01-15",
      validaAte: "2025-07-15", // >30 dias = verde
      status: "ativo",
      comprovante: "https://...",
    },
    {
      id: "cert-002",
      ongId: "org-001",
      tipo: "cnd_estadual",
      emitidaEm: "2024-02-01",
      validaAte: "2025-08-01",
      status: "ativo",
      comprovante: "https://...",
    },
    {
      id: "cert-003",
      ongId: "org-006", // Raízes
      tipo: "ata_diretoria",
      emitidaEm: "2023-04-15",
      validaAte: "2025-04-15", // Vencido = vermelho
      status: "vencido",
    },
    // ...
  ];
  ```

**Tempo estimado:** 45 min

---

#### Task 3.3: Criar Componente Painel de Compliance [P1]
- [ ] Novo arquivo: `apps/web/src/components/CompliancePanel.tsx`
- [ ] Props: `ongId: string`
- [ ] Exibir:
  - Lista de certidões com status visual (✅ Verde, ⚠️ Amarelo, ❌ Vermelho)
  - Datas de vencimento
  - Score de compliance: `(certidõesValidas / totalCertidões) * 100`
  - Recomendação em texto (verde/amarelo/vermelho)

**Tempo estimado:** 1.5 horas

---

#### Task 3.4: Integrar Compliance na Página de ONG [P1]
- [ ] Adicionar componente `CompliancePanel` ao `apps/web/src/app/organizacoes/[id]/page.tsx`
- [ ] Exibir como card destacado antes da contabilidade

**Tempo estimado:** 30 min

---

### SEMANA 4: Formalização & White-Label

#### Task 4.1: Criar Componente Gerador de Recibo PDF [P1]
- [ ] Novo arquivo: `apps/web/src/components/ReciboGerador.tsx`
- [ ] Usar biblioteca: `react-pdf` ou `html2pdf`
- [ ] Props:
  - `ongNome, ongCnpj`
  - `doadorNome, doadorCnpj`
  - `valor`
  - `mecanismo`
  - `data`
  - `projetoNome`
  - `escritorioLogo?` (URL da logo do escritório)

- [ ] Template PDF com campos acima + texto legal
- [ ] Botão: "Baixar Recibo em PDF"

**Tempo estimado:** 2.5 horas

**Dependência:** Escolher e instalar biblioteca PDF (`npm install react-pdf`)

---

#### Task 4.2: Criar Seção de Lançamento Sugerido [P1]
- [ ] Novo componente: `apps/web/src/components/LancamentoSugerido.tsx`
- [ ] Props:
  - `mecanismo: string` ("Rouanet", "FIA", etc.)
  - `valor: number`

- [ ] Exibir:
  - Sugestão de débito/crédito
  - Descrição
  - Botão: "Copiar para Clipboard"

**Tempo estimado:** 1 hora

---

#### Task 4.3: Adicionar Campo Logo ao Escritório [P1]
- [ ] Adicionar campo `logoUrl` ao tipo `EscritorioContabil`
- [ ] No dashboard, exibir logo no topo
- [ ] Usar logo do escritório nos PDFs exportados

**Tempo estimado:** 45 min

---

### VERIFICAÇÃO FINAL: Checklist de QA

#### Teste 1: Login e Navegação [P0]
- [ ] Contador consegue fazer login
- [ ] Dashboard mostra todas as empresas clientes
- [ ] Botão "Simular" navega para /contador/simulador

#### Teste 2: Simulador [P0]
- [ ] Selecionar empresa pré-carrega IRPJ
- [ ] Clicar "Calcular" mostra tabela de incentivos
- [ ] Total potencial está correto

#### Teste 3: Compliance [P0]
- [ ] Painel de compliance mostra certidões com cores corretas
- [ ] Score de compliance é calculado corretamente
- [ ] Alerta de vencimento aparece quando <7 dias

#### Teste 4: Recibo [P1]
- [ ] Botão "Gerar Recibo" abre diálogo
- [ ] PDF é baixado com nome correto
- [ ] PDF contém todos os dados

#### Teste 5: Lançamento [P1]
- [ ] Componente exibe sugestão correta para cada mecanismo
- [ ] Botão "Copiar" copia para clipboard

#### Teste 6: White-Label [P1]
- [ ] Logo do escritório aparece no PDF
- [ ] Logo aparece no dashboard

---

## 📊 Timeline de Execução

| Semana | Task | Horas | Responsável |
|--------|------|-------|-------------|
| 1 | 1.1 - 1.4 | 3.5 | Backend + Frontend |
| 2 | 2.1 - 2.3 | 3.75 | Frontend |
| 3 | 3.1 - 3.4 | 3.5 | Frontend |
| 4 | 4.1 - 4.3 | 4.5 | Frontend |
| **Total** | | **15.25 horas** | |

---

## 🔧 Dependências & Instalações

- [ ] `npm install html2pdf` (para geração de PDF)
- [ ] `npm install react-pdf` (alternativa: usar `html2pdf`)
- [ ] Atualizar `packages/shared/src/index.ts` com novos tipos

---

## 📝 Git Branches & Commits

```bash
# Branch principal
git checkout -b feature/modulo-contador

# Commits por semana
git commit -m "feat(contador): adicionar tipos Escritorio e EmpresaCliente"
git commit -m "feat(contador): expandir mockData com escritórios"
git commit -m "feat(contador): criar dashboard inicial"
git commit -m "feat(contador): implementar simulador fiscal"
git commit -m "feat(contador): integrar painel de compliance"
git commit -m "feat(contador): gerar recibo em PDF"
git commit -m "feat(contador): add sugestão de lançamento"
git commit -m "feat(contador): white-label com logo"

# Merge com main após aprovação QA
git merge main
```

---

## 📞 Contato & Escalações

| Questão | Responsável | Contato |
|---------|-------------|---------|
| Regras de cálculo de incentivos | PO/Jurídico | [email] |
| Design dos componentes | Design | [email] |
| Integração com API | Backend Lead | [email] |
| Deploy no GitHub Pages | DevOps | [email] |

---

## 🎯 Critério de Sucesso

MVP é APROVADO quando:
1. ✅ Todos os testes de QA passam
2. ✅ 1 contador piloto consegue simular e exportar recibo sem dúvidas
3. ✅ Não há erros de console/build
4. ✅ Build estático funciona no GitHub Pages
5. ✅ Performance: página carrega em <2 segundos

---

**Documento vivo.** Atualizar após cada sprint.  
**Status:** Pronto para Sprint Planning  
**Data:** 27/07/2025
