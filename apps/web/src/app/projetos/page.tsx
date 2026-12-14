import { api } from '@/lib/api';
import { SELO_CRITERIOS } from '@/lib/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Pagina } from '@/components/ui/Pagina';
import { Cartao } from '@/components/ui/Cartao';
import { Botao } from '@/components/ui/Botao';
import Link from 'next/link';
import { LOCALE, t } from '@/i18n';

function SeloBadge({ selo }: { selo: string | null | undefined }) {
  if (!selo) return null;
  const s = SELO_CRITERIOS[selo as keyof typeof SELO_CRITERIOS];
  if (!s) return null;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-semibold ${s.cor}`}>
      {s.icon} {s.label}
    </span>
  );
}

export default async function ProjetosPage() {
  const { data } = await api.projetos();

  const fmt = (n: number) =>
    n >= 1_000_000
      ? `R$ ${(n / 1_000_000).toFixed(1)}M`
      : `R$ ${(n / 1_000).toFixed(0)}K`;

  return (
    <Pagina
      titulo={t('Projetos')}
      descricao={<>{data.length} {t('projetos cadastrados')}</>}
      acoes={<Botao href="/projetos/novo">{t('+ Novo Projeto')}</Botao>}
    >
      <Cartao className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Projeto')}</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Organização')}</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Status')}</th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Meta')}</th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Captado')}</th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Benef.')}</th>
              <th className="text-center py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Selo')}</th>
              <th className="text-right py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('Ações')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((p: any) => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 px-2">
                  <Link href={`/projetos/${p.id}`} className="font-medium text-gray-900 hover:text-brand-600">
                    {p.titulo}
                  </Link>
                  <p className="text-xs text-gray-400">{p.cidade}, {p.estado}</p>
                </td>
                <td className="py-3 px-2 text-gray-600">{p.organizacaoNome}</td>
                <td className="py-3 px-2"><StatusBadge status={p.status} /></td>
                <td className="py-3 px-2 text-right font-medium text-gray-800">{fmt(p.valorMeta)}</td>
                <td className="py-3 px-2 text-right font-semibold text-brand-600">{fmt(p.valorCaptado)}</td>
                <td className="py-3 px-2 text-right text-gray-600">{p.beneficiarios.toLocaleString(LOCALE)}</td>
                <td className="py-3 px-2 text-center"><SeloBadge selo={(p as any).selo} /></td>
                <td className="py-3 px-2">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/projetos/${p.id}/relatorio/anual`} title={t('Relatório Anual')} className="text-xs text-brand-600 hover:text-brand-800 border border-brand-200 rounded px-2 py-1 font-medium">{t('📋 Anual')}</Link>
                    <Link href={`/projetos/${p.id}/auditoria`} title={t('Auditoria')} className="text-xs text-gray-400 hover:text-brand-600 border border-gray-200 rounded px-2 py-1">🔍</Link>
                    <Link href={`/projetos/${p.id}/editar`} title={t('Editar')} className="text-xs text-gray-400 hover:text-brand-600 border border-gray-200 rounded px-2 py-1">✏️</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Cartao>
    </Pagina>
  );
}
