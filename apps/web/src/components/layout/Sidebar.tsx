'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import { getMenuGroupsForPerspective, PERSPECTIVE_LABELS } from '@/lib/perspective';
import { clearUser, getUser, type UserProfile, type Perspective } from '@/lib/mockAuth';
import { ArrowLeftRight, LogOut } from 'lucide-react';
import { t } from '@/i18n';

interface SidebarProps {
  perspective: Perspective;
}

export function Sidebar({ perspective }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, [perspective]);

  const menuGroups = getMenuGroupsForPerspective(perspective);
  const persp = PERSPECTIVE_LABELS[perspective];

  function handleSair() {
    clearUser();
    router.replace('/login');
  }

  return (
    <aside className="w-72 h-full bg-white border-r border-gray-200 flex flex-col shrink-0">
      {/* A marca fica só no cabeçalho; aqui é só navegação. */}
      <nav aria-label={t('Menu principal')} className="flex-1 min-h-0 px-3 py-4 space-y-5 overflow-y-auto">
        {menuGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1 text-xs font-semibold text-gray-500">{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    'sidebar-link',
                    (pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))) && 'active'
                  )}
                >
                  <item.Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer: perfil ativo + ações de sessão */}
      <div className="p-4 border-t border-gray-100 space-y-3 shrink-0">
        {/* Usuário */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-sm font-bold shrink-0">
            {(user?.name ?? persp.title)[0]}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gray-900 truncate">{user?.name ?? persp.title}</p>
            <p className="text-[11px] text-gray-500 truncate">{user?.email ?? persp.subtitle}</p>
          </div>
        </div>
        {/* Ações */}
        <div className="flex gap-2">
          <Link
            href="/login"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {t('Trocar perfil')}
          </Link>
          <button
            onClick={handleSair}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-100 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {t('Sair')}
          </button>
        </div>
      </div>
    </aside>
  );
}
