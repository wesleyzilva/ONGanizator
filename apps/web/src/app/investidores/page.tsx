import { api } from '@/lib/api';
import Link from 'next/link';
import { Pagina } from '@/components/ui/Pagina';
import { Cartao } from '@/components/ui/Cartao';
import { Botao } from '@/components/ui/Botao';
import { Etiqueta } from '@/components/ui/Etiqueta';
import { t } from '@/i18n';
import { rotuloDoOds } from '@/lib/rotulos';

export default async function InvestidoresPage() {
  const { data } = await api.investidores();

  const tipoLabel: Record<string, string> = {
    pessoa_fisica: t('Pessoa Física'),
    empresa: t('Empresa'),
    instituto: t('Instituto'),
    fundacao: t('Fundação'),
  };

  const fmt = (n: number) =>
    n >= 1_000_000
      ? `R$ ${(n / 1_000_000).toFixed(1)}M`
      : `R$ ${(n / 1_000).toFixed(0)}K`;

  return (
    <Pagina
      titulo={t('Investidores & Patrocinadores')}
      descricao={<>{data.length} {t('investidores ativos na plataforma')}</>}
      acoes={<Botao href="/investidores/novo/editar">{t('+ Cadastrar Investidor')}</Botao>}
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((inv: any) => (
          <Cartao key={inv.id}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-900">{inv.nome}</h3>
                <p className="text-xs text-gray-400">{tipoLabel[inv.tipo]}</p>
              </div>
              <Link
                href={`/investidores/${inv.id}/match`}
                className="text-xs text-brand-600 hover:text-brand-700 font-semibold border border-brand-200 rounded-lg px-3 py-1.5"
              >
                {t('Ver Matches')}
              </Link>
              <Link href={`/investidores/${inv.id}/editar`} className="text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-2 py-1.5">✏️</Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-400">{t('Ticket Mínimo')}</p>
                <p className="text-sm font-semibold text-gray-800">{fmt(inv.ticketMin)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">{t('Ticket Máximo')}</p>
                <p className="text-sm font-semibold text-gray-800">{fmt(inv.ticketMax)}</p>
              </div>
            </div>

            <div className="mt-3">
              <p className="text-xs text-gray-400 mb-1.5">{t('ODS de interesse')}</p>
              <div className="flex flex-wrap gap-1">
                {inv.ods.map((o: number) => (
                  <Etiqueta key={o} tom="marca">{rotuloDoOds(o)}</Etiqueta>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <p className="text-xs text-gray-400 mb-1.5">{t('Regiões')}</p>
              <div className="flex flex-wrap gap-1">
                {inv.regioes.map((r: string) => (
                  <Etiqueta key={r}>{r}</Etiqueta>
                ))}
              </div>
            </div>
          </Cartao>
        ))}
      </div>
    </Pagina>
  );
}
