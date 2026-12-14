'use client';

import Link from 'next/link';
import { ArrowLeftRight, Menu } from 'lucide-react';
import { type Perspective } from '@/lib/mockAuth';
import { PERSPECTIVE_LABELS } from '@/lib/perspective';
import { MARCA } from '@/lib/brand';
import { MarcaSimbolo } from '@/components/ui/MarcaSimbolo';
import { TrocaDeIdioma } from '@/components/ui/TrocaDeIdioma';
import { t } from '@/i18n';

interface HeaderProps {
  perspective: Perspective;
  onToggleSidebar: () => void;
}

export default function Header({ perspective, onToggleSidebar }: HeaderProps) {
  const perfil = PERSPECTIVE_LABELS[perspective];

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-gray-200 bg-white">
      <div className="flex h-full w-full items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only">{t('Menu')}</span>
        </button>

        {/* A marca aparece só aqui: símbolo, nome e assinatura. */}
        <Link href="/" className="flex items-center gap-2.5">
          <MarcaSimbolo />
          <span className="hidden leading-tight sm:block">
            <span className="block font-titulo font-bold text-gray-900">{MARCA.nome}</span>
            <span className="block text-xs text-gray-500">{MARCA.assinatura}</span>
          </span>
        </Link>

        <div className="ml-auto">
          <TrocaDeIdioma />
        </div>

        {/* Perfil ativo: leva à tela de entrada para trocar */}
        <Link
          href="/login"
          title={t('Trocar perfil')}
          className="group flex items-center gap-2.5 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          <perfil.Icon className="h-[18px] w-[18px] text-gray-500 group-hover:text-brand-700" strokeWidth={1.75} aria-hidden="true" />
          <span className="hidden sm:block">
            <span className="block text-xs font-semibold leading-tight text-gray-900 group-hover:text-brand-700">{perfil.title}</span>
            <span className="block text-[11px] leading-tight text-gray-500">{t('trocar perfil')}</span>
          </span>
          <ArrowLeftRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-brand-600" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
