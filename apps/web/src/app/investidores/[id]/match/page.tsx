import { INVESTORS, ORGS, PROJECTS } from '@/lib/mockData';
import { calcularScoreMatch, FAIXAS_MATCH } from '@onganizator/shared';
import Link from 'next/link';
import { LOCALE, t } from '@/i18n';
import { CRITERIOS_DO_MATCH, rotuloDoMatch, rotuloDoOds } from '@/lib/rotulos';

export function generateStaticParams() {
  return INVESTORS.map((i) => ({ id: i.id }));
}

// O motor de compatibilidade (calcularScoreMatch) fica em packages/shared/src/regras/match.ts.

function MatchBar({ score, max }: { score: number; max: number }) {
  const p = Math.round((score / max) * 100);
  const color = p >= 75 ? 'bg-green-500' : p >= 40 ? 'bg-yellow-400' : 'bg-red-400';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${p}%` }} />
      </div>
      <span className="text-xs text-gray-500 w-12 text-right">{score}/{max}</span>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const color = score >= 75 ? 'text-green-600' : score >= 50 ? 'text-yellow-600' : 'text-red-500';
  const bg = score >= 75 ? 'bg-green-50 border-green-200' : score >= 50 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200';
  const label = score >= 80 ? t('Excelente') : score >= 65 ? t('Bom match') : score >= 45 ? t('Match moderado') : t('Match fraco');
  return (
    <div className={`flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 ${bg} shrink-0`}>
      <span className={`text-xl font-black ${color}`}>{score}</span>
      <span className={`text-[10px] font-semibold ${color} leading-tight text-center px-1`}>{label}</span>
    </div>
  );
}

function fmt(n: number) {
  return n >= 1_000_000 ? `R$ ${(n / 1_000_000).toFixed(1)}M` : `R$ ${(n / 1_000).toFixed(0)}K`;
}

export default async function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inv = INVESTORS.find((i) => i.id === id);
  if (!inv) return <div className="p-8 text-gray-500">{t('Investidor não encontrado.')} <Link href="/investidores" className="text-brand-600 underline">{t('Voltar')}</Link></div>;

  // calcular score para todos os projetos ativos
  const projetosComScore = PROJECTS
    .filter((p) => p.status === 'ativo' || p.status === 'em_avaliacao')
    .map((p) => {
      const org = ORGS.find((o) => o.id === p.organizacaoId);
      return { projeto: p, org, ...calcularScoreMatch(inv, p, org?.score) };
    })
    .sort((a, b) => b.total - a.total);

  const excelentes = projetosComScore.filter((m) => m.total >= FAIXAS_MATCH.excelente);
  const bons = projetosComScore.filter((m) => m.total >= FAIXAS_MATCH.bom && m.total < FAIXAS_MATCH.excelente);
  const fracos = projetosComScore.filter((m) => m.total < FAIXAS_MATCH.bom);

  // match reverso: quais outros investidores têm interesse semelhante?
  const investidoresSimilares = INVESTORS
    .filter((i) => i.id !== inv.id)
    .map((i) => ({ inv: i, odsComum: i.ods.filter((o: number) => inv.ods.includes(o)).length }))
    .filter((x) => x.odsComum >= 2)
    .sort((a, b) => b.odsComum - a.odsComum);

  const tipoLabel: Record<string, string> = { pessoa_fisica: t('Pessoa Física'), empresa: t('Empresa'), instituto: t('Instituto'), fundacao: t('Fundação') };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      {/* breadcrumb */}
      <div>
        <Link href="/investidores" className="text-xs text-gray-400 hover:text-brand-600">{t('← Investidores')}</Link>
      </div>

      {/* perfil investidor */}
      <div className="card p-6">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xl shrink-0">
            {inv.nome.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-gray-900">{inv.nome}</h1>
              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">{tipoLabel[inv.tipo]}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div><p className="text-xs text-gray-400">{t('Ticket mínimo')}</p><p className="font-semibold text-gray-800">{fmt(inv.ticketMin)}</p></div>
              <div><p className="text-xs text-gray-400">{t('Ticket máximo')}</p><p className="font-semibold text-gray-800">{fmt(inv.ticketMax)}</p></div>
              <div>
                <p className="text-xs text-gray-400 mb-1">{t('ODS de interesse')}</p>
                <div className="flex flex-wrap gap-1">{inv.ods.map((o: number) => <span key={o} className="text-xs px-1.5 py-0.5 bg-green-50 text-green-700 rounded font-medium">{rotuloDoOds(o)}</span>)}</div>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">{t('Regiões alvo')}</p>
                <div className="flex flex-wrap gap-1">{inv.regioes.map((r: string) => <span key={r} className="text-xs px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">{r}</span>)}</div>
              </div>
            </div>
          </div>
          <Link href={`/investidores/${id}/editar`}
            className="shrink-0 px-3 py-1.5 border border-gray-200 text-xs text-gray-600 rounded-lg hover:bg-gray-50">
            {t('✏️ Editar')}
          </Link>
        </div>
      </div>

      {/* resumo matches */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4 text-center border-green-200 bg-green-50">
          <p className="text-3xl font-black text-green-600">{excelentes.length}</p>
          <p className="text-xs text-green-700 font-semibold mt-1">{t('Excelentes matches')}</p>
          <p className="text-xs text-green-600">{t('Score ≥ 70')}</p>
        </div>
        <div className="card p-4 text-center border-yellow-200 bg-yellow-50">
          <p className="text-3xl font-black text-yellow-600">{bons.length}</p>
          <p className="text-xs text-yellow-700 font-semibold mt-1">{t('Bons matches')}</p>
          <p className="text-xs text-yellow-600">{t('Score 45–69')}</p>
        </div>
        <div className="card p-4 text-center border-gray-200 bg-gray-50">
          <p className="text-3xl font-black text-gray-500">{fracos.length}</p>
          <p className="text-xs text-gray-600 font-semibold mt-1">{t('Match fraco')}</p>
          <p className="text-xs text-gray-400">{t('Score')} {"<"} 45</p>
        </div>
      </div>

      {/* como o score é calculado */}
      <div className="card p-5 bg-blue-50 border-blue-200">
        <h3 className="text-sm font-bold text-blue-900 mb-3">{t('🧠 Como o Score de Compatibilidade é calculado')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs text-center">
          {[
            { label: t('Alinhamento ODS'), pts: '40 pts', desc: t('ODS em comum entre investidor e projeto') },
            { label: t('Geografia'), pts: '20 pts', desc: t('Projeto na região alvo do investidor') },
            { label: t('Ticket'), pts: '20 pts', desc: t('Meta do projeto dentro do range do investidor') },
            { label: t('Maturidade ONG'), pts: '10 pts', desc: t('Score de governança da organização') },
            { label: t('Tração'), pts: '10 pts', desc: t('% do projeto já captado (prova de conceito)') },
          ].map((c) => (
            <div key={c.label} className="bg-white rounded-lg p-3 border border-blue-100">
              <p className="font-bold text-blue-800">{c.pts}</p>
              <p className="font-semibold text-gray-800 mt-1">{c.label}</p>
              <p className="text-gray-400 mt-0.5 leading-tight">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* projetos por tier */}
      {[
        { titulo: t('🟢 Excelentes Matches'), lista: excelentes, empty: t('Nenhum projeto atingiu score ≥ 70 para este perfil.') },
        { titulo: t('🟡 Bons Matches'), lista: bons, empty: t('Nenhum projeto nesta faixa.') },
        { titulo: t('🔴 Match Fraco — oportunidades de ajuste'), lista: fracos, empty: null },
      ].map(({ titulo, lista, empty }) => lista.length > 0 ? (
        <section key={titulo}>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{titulo}</h2>
          <div className="space-y-4">
            {lista.map(({ projeto, org, total, breakdown }) => (
              <div key={projeto.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <ScoreRing score={total} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/projetos/${projeto.id}`} className="font-semibold text-gray-900 hover:text-brand-600">
                          {projeto.titulo}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">{org?.nomeFantasia} · {projeto.cidade}, {projeto.estado}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {projeto.ods.map((o: number) => <span key={o} className="text-xs px-1.5 py-0.5 bg-green-50 text-green-700 rounded font-medium">{rotuloDoOds(o)}</span>)}
                      </div>
                    </div>

                    <p className="text-sm text-gray-500 mt-2 mb-3">{projeto.descricao}</p>

                    {/* breakdown score */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                      {Object.entries(breakdown).map(([key, val]) => (
                        <div key={key} className="space-y-0.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-500 capitalize">{CRITERIOS_DO_MATCH[key] ?? key}</span>
                          </div>
                          <MatchBar score={val.score} max={val.max} />
                          <p className="text-[10px] text-gray-400 leading-tight">{rotuloDoMatch(val.label)}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                      <span>{t('💰 Meta:')} <strong className="text-gray-800">{fmt(projeto.valorMeta)}</strong></span>
                      <span>{t('📊 Captado:')} <strong className="text-brand-600">{fmt(projeto.valorCaptado)}</strong></span>
                      <span>👥 {projeto.beneficiarios.toLocaleString(LOCALE)} {t('beneficiários')}</span>
                      <span>{t('📅 Até')} {new Date(projeto.dataFim).toLocaleDateString(LOCALE)}</span>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <button className="px-4 py-1.5 bg-brand-600 text-white text-xs font-semibold rounded-lg hover:bg-brand-700 transition-colors">
                        {t('Demonstrar interesse')}
                      </button>
                      <Link href={`/projetos/${projeto.id}`}
                        className="px-4 py-1.5 border border-gray-200 text-xs text-gray-600 rounded-lg hover:bg-gray-50">
                        {t('Ver projeto completo')}
                      </Link>
                      <button className="px-4 py-1.5 border border-blue-200 text-xs text-blue-600 rounded-lg hover:bg-blue-50">
                        {t('Solicitar relatório risco')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : empty ? (
        <section key={titulo}>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">{titulo}</h2>
          <div className="card p-6 text-center text-gray-400 text-sm">{empty}</div>
        </section>
      ) : null)}

      {/* co-investidores */}
      {investidoresSimilares.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('🤝 Investidores com Perfil Semelhante (co-investimento)')}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {investidoresSimilares.map(({ inv: similar, odsComum }) => (
              <div key={similar.id} className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">
                    {similar.nome.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{similar.nome}</p>
                    <p className="text-xs text-gray-400">{tipoLabel[similar.tipo]}</p>
                  </div>
                </div>
                <p className="text-xs text-green-700 bg-green-50 rounded px-2 py-1">
                  {odsComum} {t('ODS em comum ·')} {similar.regioes.filter((r: string) => inv.regioes.includes(r)).length} {t('regiões sobrepostas')}
                </p>
                <Link href={`/investidores/${similar.id}/match`}
                  className="mt-3 flex items-center justify-center w-full py-1.5 border border-gray-200 text-xs text-gray-600 rounded-lg hover:bg-gray-50">
                  {t('Ver matches →')}
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
