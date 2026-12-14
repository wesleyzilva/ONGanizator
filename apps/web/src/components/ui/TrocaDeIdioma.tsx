'use client';

import { usePathname } from 'next/navigation';
import { IDIOMA, IDIOMAS, enderecoNoIdioma, type Idioma } from '@/i18n';

// Cada idioma aparece no próprio idioma: quem procura o inglês procura "English".
const ROTULOS: Record<Idioma, { sigla: string; nome: string }> = {
  pt: { sigla: 'PT', nome: 'Português' },
  en: { sigla: 'EN', nome: 'English' },
};

/** Troca de idioma: leva à mesma página no site do outro idioma. */
export function TrocaDeIdioma() {
  const caminho = usePathname();

  return (
    <nav aria-label="Idioma / Language" className="flex shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white text-xs font-semibold">
      {IDIOMAS.map((idioma) =>
        idioma === IDIOMA ? (
          <span key={idioma} aria-current="true" title={ROTULOS[idioma].nome} className="bg-brand-600 px-2.5 py-1.5 text-white">
            {ROTULOS[idioma].sigla}
          </span>
        ) : (
          <a
            key={idioma}
            href={enderecoNoIdioma(caminho, idioma)}
            hrefLang={idioma}
            lang={idioma}
            title={ROTULOS[idioma].nome}
            className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50 hover:text-brand-700"
          >
            {ROTULOS[idioma].sigla}
          </a>
        ),
      )}
    </nav>
  );
}
