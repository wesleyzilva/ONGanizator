import type { Metadata } from 'next';
import './fontes';
import './globals.css';
import Shell from '@/components/layout/Shell';
import { MARCA } from '@/lib/brand';
import { LANG } from '@/i18n';

export const metadata: Metadata = {
  title: MARCA.titulo,
  description: MARCA.descricao,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-tema escolhe as cores, fontes e raios (design/temas.json); lang acompanha o idioma do build.
    <html lang={LANG} data-tema={MARCA.tema}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
