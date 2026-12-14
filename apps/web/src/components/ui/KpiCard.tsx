import type { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  sub?: string;
  /** Ícone de traço (lucide-react), na cor da marca. */
  Icon?: LucideIcon;
}

/** Indicador do painel: o número é o destaque; o ícone só ajuda a achar o cartão. */
export function KpiCard({ title, value, sub, Icon }: Props) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        {Icon && (
          <span className="w-9 h-9 rounded-lg flex items-center justify-center bg-brand-50 text-brand-700">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
  );
}
