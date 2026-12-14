import { api } from '@/lib/api';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Pagina } from '@/components/ui/Pagina';
import { Cartao } from '@/components/ui/Cartao';
import { Etiqueta } from '@/components/ui/Etiqueta';
import { Building2, HandCoins, Sprout, Users } from 'lucide-react';

export default async function DashboardPage() {
  const data = await api.dashboard();

  const pct = (v: number, t: number) => t > 0 ? Math.round((v / t) * 100) : 0;
  const captadoPct = pct(data.totalCaptadoBRL, data.totalMetaBRL);
  const fmt = (n: number) =>
    n >= 1_000_000
      ? `R$ ${(n / 1_000_000).toFixed(1)}M`
      : `R$ ${(n / 1_000).toFixed(0)}K`;

  return (
    <Pagina titulo="Dashboard Executivo" descricao="Visão geral do ecossistema de impacto social" espaco="amplo">

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Organizações" value={data.totalOrganizacoes} sub="Ativamente cadastradas" Icon={Building2} />
        <KpiCard title="Projetos" value={data.totalProjetos} sub={`${data.projetosPorStatus?.ativo || 0} ativos`} Icon={Sprout} />
        <KpiCard title="Total Captado" value={fmt(data.totalCaptadoBRL)} sub={`${captadoPct}% da meta total`} Icon={HandCoins} />
        <KpiCard title="Beneficiários" value={data.totalBeneficiarios?.toLocaleString('pt-BR')} sub="Impacto direto estimado" Icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status dos projetos */}
        <Cartao titulo="Projetos por Status">
          <div className="space-y-3">
            {Object.entries(data.projetosPorStatus || {}).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <StatusBadge status={status} />
                <span className="font-semibold text-gray-700">{String(count)}</span>
              </div>
            ))}
          </div>
        </Cartao>

        {/* Top projetos */}
        <Cartao titulo="Top Projetos por Captação">
          <div className="space-y-3">
            {(data.topProjetos || []).map((p: any) => (
              <div key={p.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800">{p.titulo}</p>
                  <p className="text-xs text-gray-400">{p.organizacaoNome}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-brand-600">{fmt(p.valorCaptado)}</p>
                  <p className="text-xs text-gray-400">de {fmt(p.valorMeta)}</p>
                </div>
              </div>
            ))}
          </div>
        </Cartao>
      </div>

      {/* ODS */}
      <Cartao titulo="Cobertura por ODS">
        <div className="flex flex-wrap gap-2">
          {Object.entries(data.distribuicaoODS || {}).sort((a, b) => Number(b[1]) - Number(a[1])).map(([ods, count]) => (
            <Etiqueta key={ods} tom="marca" className="px-3 py-1">
              {ods} · {String(count)} projetos
            </Etiqueta>
          ))}
        </div>
      </Cartao>
    </Pagina>
  );
}
