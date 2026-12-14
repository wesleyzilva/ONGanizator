import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import clsx from 'clsx';

// A aparência de cada variante fica em globals.css (.btn-primary e .btn-secondary).
const VARIANTE = {
  primario: 'btn-primary',
  secundario: 'btn-secondary',
} as const;

interface Comum {
  /** primario: a ação principal da tela (uma por tela). secundario: as demais. */
  variante?: keyof typeof VARIANTE;
  className?: string;
  children: ReactNode;
}

type ComoLink = Comum & { href: string };
type ComoBotao = Comum & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

/** Botão do produto. Com href vira link (navegação); sem href é um botão (ação na própria tela). */
export function Botao(props: ComoLink | ComoBotao) {
  const { variante = 'primario', className, children } = props;
  const classes = clsx(VARIANTE[variante], className);

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variante: _variante, className: _className, children: _children, href: _href, type = 'button', ...resto } = props;
  return (
    <button type={type} className={classes} {...resto}>
      {children}
    </button>
  );
}
