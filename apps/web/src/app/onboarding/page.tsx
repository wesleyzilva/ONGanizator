'use client';
// Tela de boas-vindas + autodiagnóstico gamificado para emissão de Selos
// Fluxo: splash → 5 dimensões (5 perguntas cada) → resultado com selo recomendado

import { useState } from 'react';
import Link from 'next/link';
import { DIAGNOSTICO_DIMENSOES } from '@/lib/mockData';
import { pontuarDimensaoOnboarding, pontuarOnboarding, seloParaScore } from '@onganizator/shared';
import { MARCA } from '@/lib/brand';
import { t } from '@/i18n';

type Resposta = 'sim' | 'nao' | 'parcial' | null;

interface Respostas {
  [perguntaId: string]: Resposta;
}

const SELO_INFO = {
  bronze: {
    label: t('🥉 Selo Bronze'),
    desc: t('Organização cadastrada, projeto aprovado para prospecção.'),
    cor: 'bg-amber-50 border-amber-300 text-amber-800',
    corBtn: 'bg-amber-600 hover:bg-amber-700',
    requisito: t('Mínimo 40% de conformidade nas dimensões básicas.'),
    proxPasso: t('Complete o cadastro da organização e aprove pelo menos um projeto.'),
  },
  prata: {
    label: t('🥈 Selo Prata'),
    desc: t('Documentação validada, Key Results cadastrados e metas mensuráveis.'),
    cor: 'bg-gray-50 border-gray-300 text-gray-700',
    corBtn: 'bg-gray-500 hover:bg-gray-600',
    requisito: t('Mínimo 65% de conformidade nas 5 dimensões.'),
    proxPasso: t('Valide a documentação e cadastre os KRs dos projetos.'),
  },
  ouro: {
    label: t('🥇 Selo Ouro'),
    desc: t('Primeira entrega auditável com relatório de impacto e prestação de contas.'),
    cor: 'bg-yellow-50 border-yellow-300 text-yellow-800',
    corBtn: 'bg-yellow-600 hover:bg-yellow-700',
    requisito: t('Mínimo 85% de conformidade em todas as dimensões.'),
    proxPasso: t('Publique o relatório anual e conclua o pacote de auditoria.'),
  },
  diamante: {
    label: t('💎 Selo Diamante'),
    desc: t('Organização com Captação Ativa e prestação de contas validada.'),
    cor: 'bg-cyan-50 border-cyan-300 text-cyan-800',
    corBtn: 'bg-cyan-600 hover:bg-cyan-700',
    requisito: t('Selo Ouro atingido + ao menos 1 projeto com captação concluída e prestação de contas validada.'),
    proxPasso: t('Conclua um projeto com captação e submeta a prestação de contas para validação.'),
  },
} as const;

// Peso por resposta, cálculo do índice e corte de cada selo ficam em
// packages/shared/src/regras/maturidade.ts (pontuarOnboarding, seloParaScore).

// Ações prioritárias por dimensão (chaveado pelo id da dimensão: gov, fin, comp, exec, imp)
const ACOES_POR_DIMENSAO: Record<string, string[]> = {
  gov: [
    t('Atualizar estatuto social com advogado especialista'),
    t('Formalizar ata de eleição da diretoria'),
    t('Ativar Conselho Fiscal com reuniões regulares'),
    t('Registrar assembleia geral anual em ata'),
  ],
  exec: [
    t('Elaborar planejamento estratégico 2024-2026'),
    t('Documentar processos operacionais chave'),
    t('Definir indicadores de desempenho (KPIs)'),
    t('Implantar gestão de riscos básica'),
  ],
  fin: [
    t('Contratar contador com experiência em terceiro setor'),
    t('Implantar fluxo de caixa mensal'),
    t('Elaborar DRE semestral'),
    t('Constituir fundo de reserva operacional (3 meses)'),
  ],
  imp: [
    t('Definir teoria da mudança do projeto'),
    t('Mapear ODS relacionados à missão'),
    t('Implantar coleta de indicadores de impacto'),
    t('Produzir relatório de resultados semestral'),
  ],
  comp: [
    t('Mapear mecanismos de captação elegíveis (Rouanet, FIA)'),
    t('Montar portfólio de projetos com KRs'),
    t('Cadastrar banco de potenciais financiadores'),
    t('Elaborar plano de sustentabilidade financeira'),
  ],
};

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full bg-gray-100 rounded-full h-2">
      <div
        className="h-2 rounded-full bg-brand-500 transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function OnboardingPage() {
  const [etapa, setEtapa] = useState<'splash' | 'questionario' | 'resultado'>('splash');
  const [dimIndex, setDimIndex] = useState(0);
  const [pergIndex, setPergIndex] = useState(0);
  const [respostas, setRespostas] = useState<Respostas>({});

  const totalPerguntas = DIAGNOSTICO_DIMENSOES.reduce((acc, d) => acc + d.perguntas.length, 0);
  const respondidas = Object.keys(respostas).length;

  const dimAtual = DIAGNOSTICO_DIMENSOES[dimIndex];
  const pergAtual = dimAtual?.perguntas[pergIndex];

  function responder(r: Resposta) {
    if (!pergAtual) return;
    const novas = { ...respostas, [pergAtual.id]: r };
    setRespostas(novas);

    // avança
    const proxPerg = pergIndex + 1;
    if (proxPerg < dimAtual.perguntas.length) {
      setPergIndex(proxPerg);
    } else {
      const proxDim = dimIndex + 1;
      if (proxDim < DIAGNOSTICO_DIMENSOES.length) {
        setDimIndex(proxDim);
        setPergIndex(0);
      } else {
        setEtapa('resultado');
      }
    }
  }

  function voltar() {
    if (pergIndex > 0) {
      setPergIndex(pergIndex - 1);
    } else if (dimIndex > 0) {
      const dimAnterior = dimIndex - 1;
      setDimIndex(dimAnterior);
      setPergIndex(DIAGNOSTICO_DIMENSOES[dimAnterior].perguntas.length - 1);
    }
  }

  // ── SPLASH ─────────────────────────────────────────────────────────────────
  if (etapa === 'splash') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <div className="max-w-xl w-full text-center space-y-8">
          {/* logo / mascote */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-4xl shadow-lg">
              🌱
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-gray-900">
              {t('Bem-vindo {0}!', MARCA.aoNome)}
            </h1>
            <p className="text-gray-500 text-base leading-relaxed">
              {t('Vamos fazer um autodiagnóstico rápido para entender a maturidade da sua organização e indicar o')} <strong>{t('Selo de Credibilidade')}</strong> {t('mais adequado para vocês.')}
            </p>
          </div>

          {/* selos preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {(['bronze', 'prata', 'ouro', 'diamante'] as const).map((s) => (
              <div key={s} className={`rounded-xl border-2 p-3 ${SELO_INFO[s].cor}`}>
                <p className="font-bold">{SELO_INFO[s].label}</p>
                <p className="text-xs mt-1 opacity-80">{SELO_INFO[s].desc}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm text-gray-500">
            <p>📋 {totalPerguntas} {t('perguntas em 5 dimensões')}</p>
            <p>{t('⏱️ Aproximadamente 5 minutos')}</p>
            <p>{t('🎯 Resultado imediato com recomendações')}</p>
          </div>

          <button
            onClick={() => setEtapa('questionario')}
            className="w-full py-3.5 px-6 rounded-xl bg-brand-600 text-white font-semibold text-base hover:bg-brand-700 transition-colors shadow-md"
          >
            {t('Iniciar autodiagnóstico →')}
          </button>

          <p className="text-xs text-gray-400">
            {t('Já tem uma conta?')}{' '}
            <Link href="/login" className="text-brand-600 hover:underline">
              {t('Fazer login')}
            </Link>
          </p>
        </div>
      </div>
    );
  }

  // ── QUESTIONÁRIO ───────────────────────────────────────────────────────────
  if (etapa === 'questionario' && pergAtual) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <div className="max-w-xl w-full space-y-6">
          {/* progresso geral */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>{t('Progresso')}</span>
              <span>{respondidas}/{totalPerguntas} {t('perguntas')}</span>
            </div>
            <ProgressBar current={respondidas} total={totalPerguntas} />
          </div>

          {/* dimensão atual */}
          <div className="flex items-center gap-3">
            <span className="text-3xl">{dimAtual.icone}</span>
            <div>
              <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider">
                {t('Dimensão')} {dimIndex + 1} {t('de')} {DIAGNOSTICO_DIMENSOES.length}
              </p>
              <p className="text-base font-bold text-gray-900">{dimAtual.titulo}</p>
              <p className="text-xs text-gray-500">{dimAtual.descricao}</p>
            </div>
          </div>

          {/* card de pergunta */}
          <div className="rounded-2xl border-2 border-brand-100 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-100 text-brand-700 text-sm font-bold flex items-center justify-center">
                {pergIndex + 1}
              </span>
              <p className="text-gray-800 text-base leading-relaxed">{pergAtual.texto}</p>
            </div>

            {/* botões de resposta */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => responder('sim')}
                className="py-3 rounded-xl border-2 border-green-200 bg-green-50 text-green-700 font-semibold hover:bg-green-100 hover:border-green-400 transition-colors"
              >
                {t('✓ Sim')}
              </button>
              <button
                onClick={() => responder('parcial')}
                className="py-3 rounded-xl border-2 border-yellow-200 bg-yellow-50 text-yellow-700 font-semibold hover:bg-yellow-100 hover:border-yellow-400 transition-colors"
              >
                {t('◑ Parcial')}
              </button>
              <button
                onClick={() => responder('nao')}
                className="py-3 rounded-xl border-2 border-red-200 bg-red-50 text-red-700 font-semibold hover:bg-red-100 hover:border-red-400 transition-colors"
              >
                {t('✗ Não')}
              </button>
            </div>
          </div>

          {/* navegação */}
          <div className="flex justify-between items-center">
            <button
              onClick={voltar}
              disabled={dimIndex === 0 && pergIndex === 0}
              className="text-sm text-gray-500 hover:text-gray-700 disabled:opacity-30"
            >
              {t('← Voltar')}
            </button>
            <div className="flex gap-1">
              {DIAGNOSTICO_DIMENSOES.map((d, i) => (
                <span
                  key={d.id}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i < dimIndex
                      ? 'bg-brand-500'
                      : i === dimIndex
                      ? 'bg-brand-300'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400">
              {pergIndex + 1}/{dimAtual.perguntas.length} {t('nesta dimensão')}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTADO ──────────────────────────────────────────────────────────────
  if (etapa === 'resultado') {
    const score = pontuarOnboarding(DIAGNOSTICO_DIMENSOES, respostas);
    const seloKey = seloParaScore(score);
    const selo = seloKey ? SELO_INFO[seloKey] : null;

    // score por dimensão
    const scoresPorDim = DIAGNOSTICO_DIMENSOES.map((dim) => ({
      ...dim,
      score: pontuarDimensaoOnboarding(dim, respostas),
    }));

    const scoreCor = seloKey === 'ouro' ? 'text-yellow-600' : seloKey === 'prata' ? 'text-gray-500' : seloKey === 'bronze' ? 'text-amber-600' : 'text-red-500';

    return (
      <div className="p-6 max-w-2xl mx-auto space-y-8">
        {/* resultado principal */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-5xl shadow-md">
            {seloKey === 'ouro' ? '🥇' : seloKey === 'prata' ? '🥈' : seloKey === 'bronze' ? '🥉' : '📋'}
          </div>
          <div>
            <p className="text-4xl font-black text-gray-900">
              <span className={scoreCor}>{score}%</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">{t('índice geral de maturidade')}</p>
          </div>

          {selo ? (
            <div className={`rounded-2xl border-2 p-5 ${selo.cor}`}>
              <p className="text-xl font-bold">{selo.label}</p>
              <p className="text-sm mt-1">{selo.desc}</p>
              <p className="text-xs mt-2 opacity-70">{selo.requisito}</p>
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-gray-200 bg-gray-50 p-5 text-gray-500">
              <p className="font-bold">{t('Ainda sem selo elegível')}</p>
              <p className="text-sm mt-1">
                {t('Pontuação abaixo de 40%. Foque nas dimensões com menor score para atingir o Selo Bronze.')}
              </p>
            </div>
          )}
        </div>

        {/* score por dimensão */}
        <div className="card p-5 space-y-4">
          <h2 className="font-bold text-gray-900">{t('Resultado por dimensão')}</h2>
          {scoresPorDim.map((dim) => {
            const cor =
              dim.score >= 80
                ? 'bg-green-500'
                : dim.score >= 60
                ? 'bg-yellow-400'
                : 'bg-red-400';
            const txt =
              dim.score >= 80
                ? 'text-green-700'
                : dim.score >= 60
                ? 'text-yellow-700'
                : 'text-red-600';
            return (
              <div key={dim.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="flex gap-1.5 items-center font-medium text-gray-700">
                    <span>{dim.icone}</span> {dim.titulo}
                  </span>
                  <span className={`font-bold ${txt}`}>{dim.score}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cor} transition-all duration-700`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* próximos passos */}
        {selo && (
          <div className="card p-5 space-y-3">
            <h2 className="font-bold text-gray-900">{t('Próximos passos para')} {selo.label}</h2>
            <p className="text-sm text-gray-600">{selo.proxPasso}</p>
            <div className="flex gap-3 flex-wrap">
              <Link
                href="/diagnostico"
                className="px-4 py-2 rounded-lg border border-brand-300 text-brand-700 text-sm font-medium hover:bg-brand-50"
              >
                {t('Ver diagnóstico completo')}
              </Link>
              <Link
                href="/organizacoes"
                className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700"
              >
                {t('Cadastrar organização')}
              </Link>
            </div>
          </div>
        )}

        {/* Caminho para o Diamante */}
        <div className="card p-5 space-y-3">
          <h2 className="font-bold text-gray-900">{t('Seu caminho para o Diamante')}</h2>
          <p className="text-xs text-gray-500">{t('Os 4 níveis de certificação da plataforma {0}', MARCA.nome)}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(['bronze', 'prata', 'ouro', 'diamante'] as const).map((s, idx) => {
              const ORDEM = ['bronze', 'prata', 'ouro', 'diamante'];
              const currentIdx = seloKey ? ORDEM.indexOf(seloKey) : -1;
              const isAtual = s === seloKey;
              const isAlcancado = idx <= currentIdx;
              return (
                <div
                  key={s}
                  className={`rounded-xl border-2 p-3 text-center transition-all ${
                    isAtual
                      ? SELO_INFO[s].cor + ' ring-2 ring-offset-1 ring-indigo-400 shadow-sm'
                      : isAlcancado
                      ? SELO_INFO[s].cor
                      : 'bg-gray-50 border-gray-200 opacity-50'
                  }`}
                >
                  <p className="font-bold text-sm leading-tight">{SELO_INFO[s].label}</p>
                  {isAtual && (
                    <span className="inline-block text-xs mt-1 px-2 py-0.5 bg-white/70 rounded-full font-medium">
                      {t('Nível atual')}
                    </span>
                  )}
                  {!isAtual && s === 'diamante' && (
                    <span className="inline-block text-xs mt-1 text-cyan-600 font-medium">
                      {t('Próximo horizonte')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {seloKey === 'ouro' && (
            <p className="text-xs text-cyan-700 font-medium">
              {t('💎 Você está próximo do Diamante! Conclua um projeto com captação e submeta a prestação de contas.')}
            </p>
          )}
        </div>

        {/* plano de ação prioritário */}
        {(() => {
          const dimsBaixas = scoresPorDim.filter((d) => d.score < 70).slice(0, 3);
          if (dimsBaixas.length === 0) return null;
          return (
            <div className="card p-5 space-y-4">
              <div>
                <h2 className="font-bold text-gray-900">{t('Plano de Ação Prioritário')}</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {t('Dimensões com score abaixo de 70% — ações sugeridas para avançar')}
                </p>
              </div>
              {dimsBaixas.map((dim) => (
                <div key={dim.id} className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <span>{dim.icone}</span>
                    <span>{dim.titulo}</span>
                    <span className="text-red-500 font-normal">({dim.score}%)</span>
                  </p>
                  <ul className="space-y-1 pl-1">
                    {(ACOES_POR_DIMENSAO[dim.id] ?? []).map((acao, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-600">
                        <span className="text-gray-300 shrink-0 select-none">□</span>
                        {acao}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          );
        })()}

        {/* ações */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => {
              setRespostas({});
              setDimIndex(0);
              setPergIndex(0);
              setEtapa('questionario');
            }}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 text-sm hover:bg-gray-50"
          >
            {t('↺ Refazer diagnóstico')}
          </button>
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700"
          >
            {t('Ir para o painel →')}
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
