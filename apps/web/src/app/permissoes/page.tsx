import { t } from '@/i18n';

export const dynamic = 'force-static';

type Role = 'Administrador' | 'Advogado' | 'Contador' | 'ONG' | 'Investidor' | 'Fundação';

type Cell = '✅' | '👁' | '—';

interface MatrixRow {
  modulo: string;
  acao: string;
  adm: Cell;
  advogado: Cell;
  contador: Cell;
  ong: Cell;
  investidor: Cell;
  fundacao: Cell;
  nota?: string;
}

const MATRIX: MatrixRow[] = [
  // ─── Organização ───
  {
    modulo: t('Organizações'), acao: t('Cadastrar / editar ONG'),
    adm: '✅', advogado: '✅', contador: '—', ong: '✅', investidor: '—', fundacao: '—',
    nota: t('ONG edita apenas a própria organização'),
  },
  {
    modulo: t('Organizações'), acao: t('Visualizar ONGs'),
    adm: '✅', advogado: '✅', contador: '—', ong: '✅', investidor: '—', fundacao: '—',
  },
  // ─── Projetos ───
  {
    modulo: t('Projetos'), acao: t('Cadastrar projeto'),
    adm: '✅', advogado: '—', contador: '—', ong: '✅', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Projetos'), acao: t('Editar projeto'),
    adm: '✅', advogado: '—', contador: '—', ong: '✅', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Projetos'), acao: t('Visualizar projetos'),
    adm: '✅', advogado: '✅', contador: '✅', ong: '✅', investidor: '✅', fundacao: '✅',
  },
  {
    modulo: t('Projetos'), acao: t('Aprovar para prospecção'),
    adm: '✅', advogado: '✅', contador: '—', ong: '—', investidor: '—', fundacao: '—',
    nota: t('Gera evento de auditoria com timestamp'),
  },
  {
    modulo: t('Projetos'), acao: t('Gerar proposta para patrocinador'),
    adm: '✅', advogado: '✅', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Projetos'), acao: t('Ver relatório anual'),
    adm: '✅', advogado: '✅', contador: '✅', ong: '✅', investidor: '👁', fundacao: '👁',
    nota: t('Investidor/Fundação: somente leitura do PDF/view'),
  },
  {
    modulo: t('Projetos'), acao: t('Acessar pacote de auditoria'),
    adm: '✅', advogado: '✅', contador: '✅', ong: '—', investidor: '👁', fundacao: '👁',
    nota: t('Investidor/Fundação: somente leitura'),
  },
  // ─── Captação ───
  {
    modulo: t('Captação'), acao: t('Gerenciar CRM / prospecção'),
    adm: '✅', advogado: '✅', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Captação'), acao: t('Selecionar mecanismo / simular incentivo'),
    adm: '✅', advogado: '✅', contador: '✅', ong: '—', investidor: '—', fundacao: '—',
    nota: t('Contador pode simular para orientar cliente'),
  },
  {
    modulo: t('Captação'), acao: t('Acessar marketplace de editais'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '✅', fundacao: '✅',
  },
  {
    modulo: t('Captação'), acao: t('Crowdfunding'),
    adm: '✅', advogado: '—', contador: '—', ong: '✅', investidor: '✅', fundacao: '—',
  },
  // ─── Financiadores ───
  {
    modulo: t('Financiadores'), acao: t('Ver perfil de financiadores'),
    adm: '✅', advogado: '✅', contador: '—', ong: '—', investidor: '✅', fundacao: '✅',
  },
  {
    modulo: t('Financiadores'), acao: t('Editar perfil de financiador'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '✅', fundacao: '✅',
    nota: t('Cada financiador edita apenas o próprio perfil'),
  },
  // ─── Governança ───
  {
    modulo: t('Governança'), acao: t('Diagnóstico de maturidade ONG'),
    adm: '✅', advogado: '—', contador: '—', ong: '✅', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Governança'), acao: t('Análise de risco'),
    adm: '✅', advogado: '✅', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Governança'), acao: t('Validar contabilidade / comprovantes'),
    adm: '✅', advogado: '—', contador: '✅', ong: '—', investidor: '—', fundacao: '—',
  },
  // ─── Impacto ───
  {
    modulo: t('Impacto'), acao: t('Monitoramento de KRs e metas'),
    adm: '✅', advogado: '—', contador: '✅', ong: '✅', investidor: '—', fundacao: '✅',
  },
  {
    modulo: t('Impacto'), acao: t('Impacto & ESG / ODS'),
    adm: '✅', advogado: '—', contador: '—', ong: '✅', investidor: '—', fundacao: '✅',
  },
  {
    modulo: t('Impacto'), acao: t('Mentoria (acesso a programa)'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '—', fundacao: '—',
    nota: t('Recurso exclusivo do administrador da plataforma'),
  },
  // ─── Configuração ───
  {
    modulo: t('Configuração'), acao: t('White-label (nome, cor, logo)'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Configuração'), acao: t('Roteiro de demo / webinar'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
  {
    modulo: t('Configuração'), acao: t('Visualizar esta matriz'),
    adm: '✅', advogado: '—', contador: '—', ong: '—', investidor: '—', fundacao: '—',
  },
];

const ROLES: { key: keyof MatrixRow; label: Role; color: string }[] = [
  { key: 'adm',       label: t('Administrador'), color: 'bg-slate-700 text-white' },
  { key: 'advogado',  label: t('Advogado'),      color: 'bg-indigo-700 text-white' },
  { key: 'contador',  label: t('Contador'),      color: 'bg-emerald-700 text-white' },
  { key: 'ong',       label: t('ONG'),          color: 'bg-green-600 text-white' },
  { key: 'investidor',label: t('Investidor'),    color: 'bg-amber-600 text-white' },
  { key: 'fundacao',  label: t('Fundação'),      color: 'bg-purple-700 text-white' },
];

function cellStyle(v: Cell) {
  if (v === '✅') return 'text-emerald-600 font-semibold text-base';
  if (v === '👁') return 'text-amber-500 font-semibold text-base';
  return 'text-slate-300 text-base';
}

const modulos = Array.from(new Set(MATRIX.map((r) => r.modulo)));

export default function PermissoesPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="p-3 bg-slate-100 rounded-xl text-3xl">🔐</div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('Matriz de Permissões')}</h1>
          <p className="text-slate-500 mt-1">
            {t('Resumo de quem pode')} <strong>{t('criar/editar')}</strong> {t('(✅), apenas')} <strong>{t('visualizar')}</strong> {t('(👁) ou')} <strong>{t('não acessa')}</strong> {t('(—) cada módulo da plataforma.')}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-lg border border-emerald-200">
          <span className="text-emerald-600 font-bold">✅</span>
          <span className="text-emerald-700">{t('Acesso completo (criar / editar / executar)')}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-lg border border-amber-200">
          <span className="text-amber-500 font-bold">👁</span>
          <span className="text-amber-700">{t('Somente leitura / visualização')}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200">
          <span className="text-slate-400 font-bold">—</span>
          <span className="text-slate-500">{t('Sem acesso')}</span>
        </div>
      </div>

      {/* Role chips */}
      <div className="flex flex-wrap gap-2">
        {ROLES.map((r) => (
          <span key={r.key} className={`px-3 py-1 rounded-full text-xs font-semibold ${r.color}`}>
            {r.label}
          </span>
        ))}
      </div>

      {/* Matrix table per modulo */}
      {modulos.map((modulo) => {
        const rows = MATRIX.filter((r) => r.modulo === modulo);
        return (
          <div key={modulo} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-600 uppercase tracking-wider">{modulo}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-5 py-2.5 font-medium text-slate-500 w-64">{t('Ação')}</th>
                    {ROLES.map((r) => (
                      <th key={r.key} className="text-center px-3 py-2.5 font-medium text-slate-500 min-w-[90px]">
                        {r.label}
                      </th>
                    ))}
                    <th className="text-left px-4 py-2.5 font-medium text-slate-500">{t('Nota')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b last:border-b-0 border-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                    >
                      <td className="px-5 py-3 text-slate-700 font-medium">{row.acao}</td>
                      {ROLES.map((r) => {
                        const v = row[r.key] as Cell;
                        return (
                          <td key={r.key} className="text-center px-3 py-3">
                            <span className={cellStyle(v)}>{v}</span>
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-slate-400 text-xs italic">{row.nota ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {/* Footer disclaimer */}
      <div className="text-xs text-slate-400 border-t border-slate-100 pt-4">
        {t('Esta matriz reflete as permissões do MVP de demonstração. Em produção, permissões serão gerenciadas por RBAC com controle granular por recurso.')}
      </div>
    </div>
  );
}
