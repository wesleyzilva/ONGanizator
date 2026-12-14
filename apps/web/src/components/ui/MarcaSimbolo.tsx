import { MARCA } from '@/lib/brand';

/** Símbolo da marca: o quadrado com a inicial do nome, na cor e na fonte do tema. */
export function MarcaSimbolo() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 font-titulo text-sm font-bold text-white">
      {MARCA.sigla}
    </span>
  );
}
