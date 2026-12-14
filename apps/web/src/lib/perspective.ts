export type { Perspective } from './mockAuth';
import type { Perspective } from './mockAuth';
import {
  Activity,
  Briefcase,
  Building2,
  Calculator,
  Clapperboard,
  ClipboardCheck,
  Gift,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  KeyRound,
  Landmark,
  LayoutDashboard,
  Leaf,
  Megaphone,
  Palette,
  Scale,
  Settings,
  ShieldAlert,
  Sprout,
  Store,
  SwatchBook,
  Target,
  User,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  /** Ícone de traço (lucide-react). Nada de emoji no menu: o desenho muda de aparelho para aparelho. */
  Icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const PERSPECTIVE_LABELS: Record<Perspective, { title: string; subtitle: string; Icon: LucideIcon }> = {
  adm:       { title: 'Administrador',       subtitle: 'Visão completa de governança e operação',                   Icon: Settings },
  ong:       { title: 'ONG',                 subtitle: 'Projetos, selos, evidências e prestação de contas',         Icon: HeartHandshake },
  investidor:{ title: 'Investidor',          subtitle: 'Decisão de aporte com clareza, risco e contrapartida',      Icon: HandCoins },
  advogado:  { title: 'Advogado',            subtitle: 'Prospecção de financiadores, compliance e contratos',       Icon: Scale },
  contador:  { title: 'Contador',            subtitle: 'Validação financeira, comprovantes e prestação de contas',  Icon: Calculator },
  fundacao:  { title: 'Fundação / Instituto',subtitle: 'Grants, chamadas, avaliação de projetos e impacto social',  Icon: Landmark },
};

const TODOS: Perspective[] = ['adm', 'ong', 'investidor', 'advogado', 'contador', 'fundacao'];

/**
 * Uma função do produto: o grupo do menu, o nome, o endereço, o ícone e os perfis que a usam.
 *
 * Função nova = uma entrada nesta lista e a página em src/app. O menu de cada perfil e a
 * permissão de rota saem daqui; não existe segunda lista para manter. Entradas do mesmo
 * grupo ficam juntas, na ordem em que aparecem no menu.
 */
export interface Modulo extends NavItem {
  grupo: string;
  perfis: Perspective[];
}

// Quem usa o quê:
// advogado: prospecção, ONGs, projetos, financiadores e risco (sem contabilidade, que é do contador).
// contador: contabilidade, projetos e monitoramento (sem prospecção).
// fundacao: financiador institucional, com projetos, financiadores, marketplace e impacto.
export const MODULOS: Modulo[] = [
  { grupo: 'Principal', label: 'Dashboard', href: '/', Icon: LayoutDashboard, perfis: TODOS },
  { grupo: 'Principal', label: 'Organizações', href: '/organizacoes', Icon: Building2, perfis: ['adm', 'ong', 'advogado', 'contador'] },
  { grupo: 'Principal', label: 'Projetos', href: '/projetos', Icon: Sprout, perfis: TODOS },
  { grupo: 'Principal', label: 'Financiadores', href: '/investidores', Icon: HandCoins, perfis: ['adm', 'investidor', 'advogado', 'fundacao'] },

  { grupo: 'Captação', label: 'Prospecção', href: '/crm', Icon: Target, perfis: ['adm', 'advogado'] },
  { grupo: 'Captação', label: 'Incentivos Fiscais', href: '/captacao', Icon: Landmark, perfis: ['adm', 'advogado', 'contador'] },
  { grupo: 'Captação', label: 'Marketplace', href: '/marketplace', Icon: Store, perfis: ['adm', 'ong', 'investidor', 'fundacao'] },
  { grupo: 'Captação', label: 'Crowdfunding', href: '/crowdfunding', Icon: Gift, perfis: ['adm', 'ong', 'investidor'] },

  { grupo: 'Governança', label: 'Diagnóstico', href: '/diagnostico', Icon: ClipboardCheck, perfis: ['adm', 'ong', 'fundacao'] },
  { grupo: 'Governança', label: 'Risco', href: '/risco', Icon: ShieldAlert, perfis: ['adm', 'advogado'] },
  { grupo: 'Governança', label: 'Contabilidade', href: '/contabilidade', Icon: Calculator, perfis: ['adm', 'contador'] },

  { grupo: 'Impacto', label: 'Monitoramento', href: '/monitoramento', Icon: Activity, perfis: ['adm', 'ong', 'contador', 'fundacao'] },
  { grupo: 'Impacto', label: 'Impacto & ESG', href: '/impacto', Icon: Leaf, perfis: ['adm', 'ong', 'investidor', 'fundacao'] },
  { grupo: 'Impacto', label: 'Mentoria', href: '/mentoria', Icon: GraduationCap, perfis: ['adm', 'ong'] },

  { grupo: 'Institucional', label: 'Para Investidores', href: '/para-investidores', Icon: Megaphone, perfis: ['adm', 'investidor', 'fundacao'] },
  { grupo: 'Institucional', label: 'Para Profissionais', href: '/para-profissionais', Icon: Briefcase, perfis: ['adm', 'advogado', 'contador'] },

  { grupo: 'Configuração', label: 'Usuários / Perfil', href: '/perfil', Icon: User, perfis: ['adm'] },
  { grupo: 'Configuração', label: 'Permissões', href: '/permissoes', Icon: KeyRound, perfis: ['adm'] },
  { grupo: 'Configuração', label: 'White-label', href: '/configuracoes', Icon: Palette, perfis: ['adm'] },
  { grupo: 'Configuração', label: 'Identidade visual', href: '/identidade', Icon: SwatchBook, perfis: ['adm'] },
  { grupo: 'Configuração', label: 'Demo', href: '/demo', Icon: Clapperboard, perfis: ['adm'] },
];

/** Rotas que existem e não entram no menu. A permissão segue a mesma regra dos módulos. */
export const ROTAS_FORA_DO_MENU: { href: string; perfis: Perspective[] }[] = [
  { href: '/login', perfis: TODOS },
  { href: '/registro', perfis: TODOS },
  { href: '/onboarding', perfis: ['adm', 'ong'] },
  { href: '/crm/lead', perfis: ['adm', 'advogado'] },
];

/** Menu de um perfil: os módulos que ele usa, agrupados, na ordem da lista. */
export function getMenuGroupsForPerspective(perspective: Perspective): NavGroup[] {
  const grupos: NavGroup[] = [];
  for (const { grupo, perfis, ...item } of MODULOS) {
    if (!perfis.includes(perspective)) continue;
    let destino = grupos.find((g) => g.label === grupo);
    if (!destino) {
      destino = { label: grupo, items: [] };
      grupos.push(destino);
    }
    destino.items.push(item);
  }
  return grupos;
}

/**
 * Diz se o perfil pode abrir o caminho (já sem o basePath /ONGanizator).
 * Vale para subrotas: '/projetos/123' é permitido a quem tem '/projetos'.
 */
export function isRouteAllowed(perspective: Perspective, pathname: string): boolean {
  return [...MODULOS, ...ROTAS_FORA_DO_MENU]
    .filter((rota) => rota.perfis.includes(perspective))
    .some(({ href }) => pathname === href || pathname.startsWith(href + '/'));
}
