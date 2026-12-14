import type { ReactNode } from 'react';
import clsx from 'clsx';

interface Props {
  /** Título do bloco, quando ele tem um. */
  titulo?: string;
  className?: string;
  children: ReactNode;
}

/** Bloco de conteúdo: fundo branco, borda e canto do tema (a classe .card de globals.css). */
export function Cartao({ titulo, className, children }: Props) {
  return (
    <div className={clsx('card', className)}>
      {titulo && <h2 className="mb-4 font-semibold text-gray-800">{titulo}</h2>}
      {children}
    </div>
  );
}
