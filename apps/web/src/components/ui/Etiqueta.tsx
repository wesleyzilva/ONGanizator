import type { ReactNode } from 'react';
import clsx from 'clsx';

// Tons que seguem o tema. Os de estado (sucesso, alerta, erro) entram aqui quando
// os tokens de estado existirem; até lá o StatusBadge cuida deles.
const TOM = {
  marca: 'bg-brand-50 text-brand-700',
  destaque: 'bg-accent-100 text-accent-800',
  neutro: 'bg-gray-100 text-gray-600',
} as const;

interface Props {
  tom?: keyof typeof TOM;
  className?: string;
  children: ReactNode;
}

/** Etiqueta pequena: categoria, contagem, marcação (a classe .badge de globals.css). */
export function Etiqueta({ tom = 'neutro', className, children }: Props) {
  return <span className={clsx('badge', TOM[tom], className)}>{children}</span>;
}
