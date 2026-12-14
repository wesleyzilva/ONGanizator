// Guia visual: as identidades disponíveis, lado a lado, desenhadas com os tokens de verdade.
//
// Nada aqui é escrito à mão: nomes e textos vêm de lib/brand.ts; cores, fontes e raios
// vêm de design/temas.json. Cada bloco leva data-tema, então as mesmas classes
// (bg-brand-600, font-titulo, rounded-xl) aparecem no tema daquele bloco.

import temas from '../../../design/temas.json';
import { contraste } from '../../../design/tokens';
import { IDENTIDADES, MARCA, montarMarca, type IdIdentidade } from '@/lib/brand';
import { Pagina } from '@/components/ui/Pagina';
import { Cartao } from '@/components/ui/Cartao';
import { Botao } from '@/components/ui/Botao';
import { Etiqueta } from '@/components/ui/Etiqueta';
import { IDIOMA, t } from '@/i18n';

type Tema = (typeof temas)[keyof typeof temas];

// Classes escritas por extenso: o Tailwind só gera as que encontra no código.
const ESCALAS = [
  {
    nome: t('Marca'),
    token: 'brand',
    passos: ['bg-brand-50', 'bg-brand-100', 'bg-brand-200', 'bg-brand-300', 'bg-brand-400', 'bg-brand-500', 'bg-brand-600', 'bg-brand-700', 'bg-brand-800', 'bg-brand-900'],
  },
  {
    nome: t('Destaque'),
    token: 'accent',
    passos: ['bg-accent-50', 'bg-accent-100', 'bg-accent-200', 'bg-accent-300', 'bg-accent-400', 'bg-accent-500', 'bg-accent-600', 'bg-accent-700', 'bg-accent-800', 'bg-accent-900'],
  },
  {
    nome: t('Neutros'),
    token: 'gray',
    passos: ['bg-gray-50', 'bg-gray-100', 'bg-gray-200', 'bg-gray-300', 'bg-gray-400', 'bg-gray-500', 'bg-gray-600', 'bg-gray-700', 'bg-gray-800', 'bg-gray-900'],
  },
] as const;

/** "'Literata Variable', Georgia, serif" -> "Literata"; fonte do aparelho -> "Fonte do sistema". */
function nomeDaFonte(pilha: string): string {
  const web = pilha.match(/'([^']+)'/);
  return web ? web[1].replace(/ Variable$/, '') : t('Fonte do sistema');
}

function leituras(tema: Tema) {
  const c = tema.cores;
  return [
    { uso: t('Texto branco no botão'), razao: contraste('#ffffff', c.brand['600']) },
    { uso: t('Valor na cor da marca'), razao: contraste(c.brand['600'], '#ffffff') },
    { uso: t('Legenda sobre cartão'), razao: contraste(c.gray['400'], '#ffffff') },
  ];
}

export default function IdentidadePage() {
  const ids = Object.keys(IDENTIDADES) as IdIdentidade[];

  return (
    <Pagina
      titulo={t('Identidade visual')}
      descricao={t('As identidades disponíveis, lado a lado, desenhadas com os blocos e os tokens de verdade. A que está em uso é {0}.', MARCA.nome)}
      largura="media"
      espaco="amplo"
    >

      {ids.map((id) => {
        const identidade = IDENTIDADES[id];
        const tema = temas[identidade.tema as keyof typeof temas];
        const emUso = identidade.nome === MARCA.nome;

        return (
          <section
            key={id}
            data-tema={identidade.tema}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 font-texto text-gray-900"
          >
            <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-8">
              {/* Como a identidade se apresenta */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-titulo text-sm font-bold text-white">
                    {identidade.sigla}
                  </span>
                  <span className="font-titulo text-lg font-bold">{identidade.nome}</span>
                  {emUso && <Etiqueta tom="marca">{t('em uso')}</Etiqueta>}
                </div>

                <h2 className="mt-6 max-w-[18ch] text-3xl font-bold leading-[1.12] tracking-tight">{montarMarca(identidade, IDIOMA).chamada}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{IDIOMA === 'en' ? tema.ideia_en : tema.ideia}</p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <Botao>{t('Botão principal')}</Botao>
                  <Botao variante="secundario">{t('Secundário')}</Botao>
                  <Etiqueta tom="marca">{t('Etiqueta')}</Etiqueta>
                  <Etiqueta tom="destaque">{t('Destaque')}</Etiqueta>
                  <Etiqueta>{t('Neutra')}</Etiqueta>
                </div>

                <Cartao className="mt-5 max-w-xs">
                  <p className="text-sm font-medium text-gray-500">{t('Total captado')}</p>
                  <p className="mt-2 text-3xl font-bold">{t('R$ 1,5 mi')}</p>
                  <p className="mt-1 text-xs text-gray-400">{t('54% da meta total')}</p>
                </Cartao>
              </div>

              {/* De que a identidade é feita */}
              <div className="space-y-5">
                {ESCALAS.map((escala) => (
                  <div key={escala.token}>
                    <div className="flex items-baseline justify-between text-xs text-gray-500">
                      <span className="font-semibold text-gray-700">{escala.nome}</span>
                      <span>
                        {escala.token}-600 {tema.cores[escala.token]['600']}
                      </span>
                    </div>
                    <div className="mt-1.5 flex overflow-hidden rounded-lg border border-gray-200">
                      {escala.passos.map((classe) => (
                        <span key={classe} className={`h-9 flex-1 ${classe}`} />
                      ))}
                    </div>
                  </div>
                ))}

                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-gray-500">{t('Títulos')}</dt>
                    <dd className="font-titulo text-base font-bold">{nomeDaFonte(tema.fontes.titulo)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">{t('Texto')}</dt>
                    <dd className="text-base font-medium">{nomeDaFonte(tema.fontes.texto)}</dd>
                  </div>
                </dl>

                <div>
                  <p className="text-xs font-semibold text-gray-700">{t('Leitura (o mínimo recomendado é 4,5 para 1)')}</p>
                  <ul className="mt-1.5 space-y-1 text-sm">
                    {leituras(tema).map((l) => (
                      <li key={l.uso} className="flex items-baseline justify-between gap-4">
                        <span className="text-gray-600">{l.uso}</span>
                        <span className={l.razao >= 4.5 ? 'font-semibold text-gray-900' : 'font-semibold text-red-700'}>
                          {l.razao.toFixed(1).replace('.', ',')} {t('para 1')}{l.razao >= 4.5 ? '' : t(' (abaixo do mínimo)')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </Pagina>
  );
}
