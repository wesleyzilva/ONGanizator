import type { Metadata } from 'next';
import './fontes';
import './globals.css';
import Shell from '@/components/layout/Shell';
import { MARCA } from '@/lib/brand';

export const metadata: Metadata = {
  title: MARCA.titulo,
  description: MARCA.descricao,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-tema escolhe as cores, fontes e raios (design/temas.json).
    <html lang="pt-BR" data-tema={MARCA.tema}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
