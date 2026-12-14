'use client';

import Link from 'next/link';
import { useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { DEMO_USERS, getUser, ROLE_TO_PERSPECTIVE, setUser, UserProfile, UserRole } from '@/lib/mockAuth';
import { PERSPECTIVE_LABELS } from '@/lib/perspective';
import { CARTA, MARCA } from '@/lib/brand';
import { TrocaDeIdioma } from '@/components/ui/TrocaDeIdioma';
import { MarcaSimbolo } from '@/components/ui/MarcaSimbolo';
import { t } from '@/i18n';

const ROLE_LABELS: Record<UserRole, string> = {
  administrador: t('Administrador'),
  ong: t('ONG'),
  investidor: t('Investidor'),
  advogado: t('Advogado'),
  contador: t('Contador'),
  fundacao: t('Fundação / Instituto'),
};

const CAMPO =
  'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/25';

export default function LoginPage() {
  const [current, setCurrent] = useState<Partial<UserProfile>>({
    name: t('Administrador Demo'),
    email: 'admin@onganizator.com.br',
    role: 'administrador',
  });
  const [message, setMessage] = useState('');
  const [isSwitching, setIsSwitching] = useState(false);
  const router = useRouter();

  // Antes da primeira pintura: quem já está dentro vê direto a troca de perfil, sem piscar a apresentação.
  useLayoutEffect(() => {
    setIsSwitching(!!getUser());
  }, []);

  function handleChange(field: keyof UserProfile, value: string) {
    setCurrent((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current.email || !current.name || !current.role) {
      setMessage(t('Preencha nome, email e perfil para continuar.'));
      return;
    }

    const role = current.role as UserRole;
    setUser({
      name: current.name,
      email: current.email,
      role,
      perspective: ROLE_TO_PERSPECTIVE[role],
      consent: true,
    });

    router.push('/');
  }

  function loginDemo(user: UserProfile) {
    setUser(user);
    router.push('/');
  }

  const entrada = (
    <section aria-labelledby="entrada-titulo">
      {isSwitching ? (
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 id="entrada-titulo" className="text-2xl font-bold tracking-tight text-gray-900">{t('Trocar perfil')}</h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {t('Selecione outro perfil para mudar a jornada ativa. Seus dados de sessão serão atualizados.')}
            </p>
          </div>
          <button
            onClick={() => router.back()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            {t('Voltar')}
          </button>
        </div>
      ) : (
        <>
          <h2 id="entrada-titulo" className="text-xl font-bold text-gray-900">{t('Por onde você quer entrar?')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {t('Esta é uma demonstração com dados de exemplo. Cada perfil abre a plataforma do ponto de vista de quem a usa.')}
          </p>
        </>
      )}

      <ul className="mt-5 space-y-2">
        {DEMO_USERS.map((user) => {
          const perfil = PERSPECTIVE_LABELS[user.perspective];
          return (
            <li key={user.email}>
              <button
                type="button"
                onClick={() => loginDemo(user)}
                className="group flex w-full items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-3 text-left transition-colors hover:border-brand-400 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-white">
                  <perfil.Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-gray-900">{perfil.title}</span>
                  <span className="block text-sm text-gray-500">{perfil.subtitle}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <details className="mt-4 rounded-xl border border-gray-200 bg-white">
        <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900">
          {t('Entrar com meu nome e e-mail')}
        </summary>
        <form className="space-y-4 border-t border-gray-100 p-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('Nome')}</label>
            <input
              id="name"
              type="text"
              value={current.name}
              onChange={(event) => handleChange('name', event.target.value)}
              className={CAMPO}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('Email')}</label>
            <input
              id="email"
              type="email"
              value={current.email}
              onChange={(event) => handleChange('email', event.target.value)}
              className={CAMPO}
            />
          </div>
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">{t('Perfil')}</label>
            <select
              id="role"
              value={current.role}
              onChange={(event) => handleChange('role', event.target.value)}
              className={CAMPO}
            >
              {Object.entries(ROLE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          {message && <p className="text-sm text-red-600">{message}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {t('Entrar')}
          </button>
        </form>
      </details>

      <p className="mt-4 text-sm text-gray-600">
        {t('Ainda não tem perfil?')}{' '}
        <Link href="/registro" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">
          {t('Criar novo perfil')}
        </Link>
      </p>
    </section>
  );

  // Quem já está dentro só troca de perfil: sem apresentação no caminho.
  if (isSwitching) {
    return (
      <div className="min-h-screen bg-gray-50 px-5 py-10 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-xl">{entrada}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10 sm:px-8 lg:py-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
        {/* Porta de entrada: o que é o produto e quem está por trás dele. Os textos vêm de lib/brand.ts. */}
        <section>
          <div className="flex items-center gap-2.5">
            <MarcaSimbolo />
            <span className="font-titulo text-lg font-bold text-gray-900">{MARCA.nome}</span>
            <div className="ml-auto">
              <TrocaDeIdioma />
            </div>
          </div>

          <h1 className="mt-10 max-w-[16ch] text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl sm:leading-[1.08]">
            {MARCA.chamada}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-gray-600">{MARCA.apresentacao}</p>

          <figure className="mt-10 max-w-[34rem] border-l-2 border-accent-500 pl-5">
            <blockquote className="space-y-3 leading-relaxed text-gray-700">
              {CARTA.paragrafos.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </blockquote>
            <figcaption className="mt-3 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{CARTA.assinatura}</span>, {CARTA.papel}
            </figcaption>
          </figure>
        </section>

        <div className="lg:pt-[4.5rem]">{entrada}</div>
      </div>
    </div>
  );
}
