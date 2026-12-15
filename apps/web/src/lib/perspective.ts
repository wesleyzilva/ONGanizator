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
import { t } from '../i18n';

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
  adm:       { title: t('Administrador'),       subtitle: t('Visão completa de governança e operação'),                   Icon: Settings },
  ong:       { title: t('ONG'),              subtitle: t('Projetos, selos, evidências e prestação de contas'),         Icon: HeartHandshake },
  investidor:{ title: t('Investidor'),          subtitle: t('Decisão de aporte com clareza, risco e contrapartida'),      Icon: HandCoins },
  advogado:  { title: t('Advogado'),            subtitle: t('Prospecção de financiadores, compliance e contratos'),       Icon: Scale },
  contador:  { title: t('Contador'),            subtitle: t('Validação financeira, comprovantes e prestação de contas'),  Icon: Calculator },
  fundacao:  { title: t('Fundação / Instituto'),subtitle: t('Grants, chamadas, avaliação de projetos e impacto social'),  Icon: Landmark },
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
  { grupo: t('Principal'), label: t('Dashboard'), href: '/', Icon: LayoutDashboard, perfis: TODOS },
  { grupo: t('Principal'), label: t('Organizações'), href: '/organizacoes', Icon: Building2, perfis: ['adm', 'ong', 'advogado', 'contador'] },
  { grupo: t('Principal'), label: t('Projetos'), href: '/projetos', Icon: Sprout, perfis: TODOS },
  { grupo: t('Principal'), label: t('Financiadores'), href: '/investidores', Icon: HandCoins, perfis: ['adm', 'investidor', 'advogado', 'fundacao'] },

  { grupo: t('Captação'), label: t('Prospecção'), href: '/crm', Icon: Target, perfis: ['adm', 'advogado'] },
  { grupo: t('Captação'), label: t('Incentivos Fiscais'), href: '/captacao', Icon: Landmark, perfis: ['adm', 'advogado', 'contador'] },
  { grupo: t('Captação'), label: t('Marketplace'), href: '/marketplace', Icon: Store, perfis: ['adm', 'ong', 'investidor', 'fundacao'] },
  { grupo: t('Captação'), label: t('Crowdfunding'), href: '/crowdfunding', Icon: Gift, perfis: ['adm', 'ong', 'investidor'] },

  { grupo: t('Governança'), label: t('Diagnóstico'), href: '/diagnostico', Icon: ClipboardCheck, perfis: ['adm', 'ong', 'fundacao'] },
  { grupo: t('Governança'), label: t('Risco'), href: '/risco', Icon: ShieldAlert, perfis: ['adm', 'advogado'] },
  { grupo: t('Governança'), label: t('Contabilidade'), href: '/contabilidade', Icon: Calculator, perfis: ['adm', 'contador'] },

  { grupo: t('Impacto'), label: t('Monitoramento'), href: '/monitoramento', Icon: Activity, perfis: ['adm', 'ong', 'contador', 'fundacao'] },
  { grupo: t('Impacto'), label: t('Impacto & ESG'), href: '/impacto', Icon: Leaf, perfis: ['adm', 'ong', 'investidor', 'fundacao'] },
  { grupo: t('Impacto'), label: t('Mentoria'), href: '/mentoria', Icon: GraduationCap, perfis: ['adm', 'ong'] },

  { grupo: t('Institucional'), label: t('Para Investidores'), href: '/para-investidores', Icon: Megaphone, perfis: ['adm', 'investidor', 'fundacao'] },
  { grupo: t('Institucional'), label: t('Para Profissionais'), href: '/para-profissionais', Icon: Briefcase, perfis: ['adm', 'advogado', 'contador'] },

  { grupo: t('Configuração'), label: t('Usuários / Perfil'), href: '/perfil', Icon: User, perfis: ['adm'] },
  { grupo: t('Configuração'), label: t('Permissões'), href: '/permissoes', Icon: KeyRound, perfis: ['adm'] },
  { grupo: t('Configuração'), label: t('White-label'), href: '/configuracoes', Icon: Palette, perfis: ['adm'] },
  { grupo: t('Configuração'), label: t('Identidade visual'), href: '/identidade', Icon: SwatchBook, perfis: ['adm'] },
  { grupo: t('Configuração'), label: t('Demo'), href: '/demo', Icon: Clapperboard, perfis: ['adm'] },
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
 * Diz se o perfil pode abrir o caminho (já sem a raiz do site: use caminhoSemRaiz, de src/i18n).
 * Vale para subrotas: '/projetos/123' é permitido a quem tem '/projetos'.
 */
export function isRouteAllowed(perspective: Perspective, pathname: string): boolean {
  return [...MODULOS, ...ROTAS_FORA_DO_MENU]
    .filter((rota) => rota.perfis.includes(perspective))
    .some(({ href }) => pathname === href || pathname.startsWith(href + '/'));
}
