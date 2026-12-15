import { api } from '@/lib/api';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Pagina } from '@/components/ui/Pagina';
import { Cartao } from '@/components/ui/Cartao';
import { Botao } from '@/components/ui/Botao';
import Link from 'next/link';
import { t } from '@/i18n';

export default async function OrganizacoesPage() {
  const { data } = await api.organizacoes();

  const tipoLabel: Record<string, string> = {
    ong: t('ONG'),
    cooperativa: t('Cooperativa'),
    negocio_social: t('Negócio Social'),
  };

  return (
    <Pagina
      titulo={t('Organizações')}
      descricao={<>{data.length} {t('organizações cadastradas')}</>}
      acoes={<Botao href="/organizacoes/nova/editar">{t('+ Nova Organização')}</Botao>}
    >

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {data.map((org: any) => (
          <Link href={`/organizacoes/${org.id}`} key={org.id}>
            <Cartao className="hover:shadow-md hover:border-brand-200 transition-all cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm shrink-0">
                  {org.nomeFantasia.charAt(0)}
                </div>
                <StatusBadge status={org.nivel} />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">{org.nomeFantasia}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{tipoLabel[org.tipo]} · {org.cidade}, {org.estado}</p>
              <p className="text-xs text-gray-500 mt-1">{org.areaAtuacao}</p>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">{t('Score')}</p>
                  <p className="text-lg font-bold text-brand-600">{org.score}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{t('ODS')}</p>
                  <p className="text-xs font-medium text-gray-600">{org.ods.map((o: number) => `#${o}`).join(' ')}</p>
                </div>
              </div>
            </Cartao>
          </Link>
        ))}
      </div>
    </Pagina>
  );
}
