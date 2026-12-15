import clsx from 'clsx';
import { t } from '@/i18n';

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  ativo:         { label: t('Ativo'),         cls: 'bg-green-100 text-green-700' },
  em_avaliacao:  { label: t('Em avaliação'),  cls: 'bg-yellow-100 text-yellow-700' },
  rascunho:      { label: t('Rascunho'),      cls: 'bg-gray-100 text-gray-500' },
  pausado:       { label: t('Pausado'),       cls: 'bg-orange-100 text-orange-700' },
  encerrado:     { label: t('Encerrado'),     cls: 'bg-red-100 text-red-600' },
  aprovado:      { label: t('Aprovado'),      cls: 'bg-green-100 text-green-700' },
  aprovado_para_prospeccao: { label: t('Aprovado p/ Prospecção'), cls: 'bg-purple-100 text-purple-800' },
  pendente:      { label: t('Pendente'),      cls: 'bg-yellow-100 text-yellow-700' },
  reprovado:     { label: t('Reprovado'),     cls: 'bg-red-100 text-red-600' },
  referencia:    { label: t('Referência'),    cls: 'bg-purple-100 text-purple-700' },
  consolidado:   { label: t('Consolidado'),   cls: 'bg-blue-100 text-blue-700' },
  em_desenvolvimento: { label: t('Em desenvolvimento'), cls: 'bg-indigo-100 text-indigo-700' },
  iniciante:     { label: t('Iniciante'),     cls: 'bg-gray-100 text-gray-500' },
};

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS_MAP[status] ?? { label: status, cls: 'bg-gray-100 text-gray-500' };
  return <span className={clsx('badge', s.cls)}>{s.label}</span>;
}
