import type { ReactNode } from 'react';
import clsx from 'clsx';

const LARGURA = {
  /** Ocupa a área de conteúdo inteira: listas, painéis, tabelas. */
  cheia: '',
  /** Texto e formulários largos. */
  larga: 'mx-auto max-w-6xl',
  /** Leitura e formulários. */
  media: 'mx-auto max-w-5xl',
} as const;

interface Props {
  titulo: string;
  /** Uma linha sob o título: o que a pessoa encontra ou faz ali. */
  descricao?: ReactNode;
  /** Ações da página (use Botao), à direita do título. */
  acoes?: ReactNode;
  largura?: keyof typeof LARGURA;
  /** Distância entre os blocos da página. */
  espaco?: 'normal' | 'amplo';
  children: ReactNode;
}

/**
 * Moldura de toda página com menu: margem, título, descrição, ações e o espaço entre os blocos.
 * Página nova começa por aqui, para todas terem a mesma margem e o mesmo título.
 */
export function Pagina({ titulo, descricao, acoes, largura = 'cheia', espaco = 'normal', children }: Props) {
  return (
    <div className={clsx('p-8', espaco === 'amplo' ? 'space-y-8' : 'space-y-6', LARGURA[largura])}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{titulo}</h1>
          {descricao && <p className="mt-1 text-sm text-gray-500">{descricao}</p>}
        </div>
        {acoes}
      </div>
      {children}
    </div>
  );
}
