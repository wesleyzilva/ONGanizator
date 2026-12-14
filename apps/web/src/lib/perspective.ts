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

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Principal',
    items: [
      { label: 'Dashboard',    href: '/',             Icon: LayoutDashboard },
      { label: 'Organizações', href: '/organizacoes', Icon: Building2 },
      { label: 'Projetos',     href: '/projetos',     Icon: Sprout },
      { label: 'Financiadores',href: '/investidores', Icon: HandCoins },
    ],
  },
  {
    label: 'Captação',
    items: [
      { label: 'Prospecção',   href: '/crm',          Icon: Target },
      { label: 'Incentivos Fiscais', href: '/captacao', Icon: Landmark },
      { label: 'Marketplace',  href: '/marketplace',  Icon: Store },
      { label: 'Crowdfunding', href: '/crowdfunding', Icon: Gift },
    ],
  },
  {
    label: 'Governança',
    items: [
      { label: 'Diagnóstico',  href: '/diagnostico',  Icon: ClipboardCheck },
      { label: 'Risco',        href: '/risco',        Icon: ShieldAlert },
      { label: 'Contabilidade',href: '/contabilidade',Icon: Calculator },
    ],
  },
  {
    label: 'Impacto',
    items: [
      { label: 'Monitoramento',href: '/monitoramento',Icon: Activity },
      { label: 'Impacto & ESG',href: '/impacto',      Icon: Leaf },
      { label: 'Mentoria',     href: '/mentoria',     Icon: GraduationCap },
    ],
  },
  {
    label: 'Institucional',
    items: [
      { label: 'Para Investidores', href: '/para-investidores', Icon: Megaphone },
      { label: 'Para Profissionais', href: '/para-profissionais', Icon: Briefcase },
    ],
  },
  {
    label: 'Configuração',
    items: [
      { label: 'Usuários / Perfil', href: '/perfil', Icon: User },
      { label: 'Permissões', href: '/permissoes', Icon: KeyRound },
      { label: 'White-label', href: '/configuracoes', Icon: Palette },
      { label: 'Identidade visual', href: '/identidade', Icon: SwatchBook },
      { label: 'Demo', href: '/demo', Icon: Clapperboard },
    ],
  },
];

// Rotas permitidas por perspectiva.
// advogado: prospecção, ONGs, projetos, financiadores e risco (sem contabilidade — isso é do contador).
// contador: contabilidade, projetos e monitoramento (sem CRM/prospecção).
// fundacao: como financiador institucional — projetos, financiadores, marketplace e impacto.
const VIEW_ALLOWED_HREFS: Record<Perspective, string[]> = {
  adm: [
    '/', '/organizacoes', '/projetos', '/investidores',
    '/marketplace', '/crowdfunding', '/crm', '/captacao',
    '/diagnostico', '/risco', '/contabilidade',
    '/monitoramento', '/impacto', '/mentoria',
    '/para-investidores', '/para-profissionais',
    '/permissoes', '/configuracoes', '/identidade',
    '/login', '/registro', '/perfil', '/demo',
    '/onboarding', '/crm/lead',
  ],
  ong: [
    '/', '/organizacoes', '/projetos',
    '/diagnostico', '/monitoramento', '/impacto',
    '/crowdfunding', '/marketplace', '/mentoria',
    '/login', '/registro',
    '/onboarding',
  ],
  investidor: [
    '/', '/investidores', '/projetos', '/marketplace', '/crowdfunding',
    '/para-investidores', '/impacto',
    '/login', '/registro',
  ],
  advogado: [
    '/', '/organizacoes', '/projetos', '/investidores',
    '/crm', '/crm/lead', '/captacao', '/risco',
    '/para-profissionais', '/login', '/registro',
  ],
  contador: [
    '/', '/projetos', '/organizacoes', '/contabilidade', '/monitoramento',
    '/captacao', '/para-profissionais', '/login', '/registro',
  ],
  fundacao: [
    '/', '/projetos', '/investidores', '/marketplace',
    '/monitoramento', '/impacto', '/para-investidores',
    '/diagnostico', '/login', '/registro',
  ],
};

export function getMenuGroupsForPerspective(perspective: Perspective) {
  const allowed = new Set(VIEW_ALLOWED_HREFS[perspective]);
  return NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => allowed.has(item.href)),
  })).filter((group) => group.items.length > 0);
}

/**
 * Checks whether a given app-relative pathname is accessible for the perspective.
 * pathname should already have the basePath (/ONGanizator) stripped.
 * Supports sub-routes: e.g. '/projetos/123' is allowed if '/projetos' is in the list.
 */
export function isRouteAllowed(perspective: Perspective, pathname: string): boolean {
  const allowed = VIEW_ALLOWED_HREFS[perspective];
  return allowed.some((href) => pathname === href || pathname.startsWith(href + '/'));
}
