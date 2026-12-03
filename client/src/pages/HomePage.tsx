import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  ShieldCheck,
  Truck,
  Camera,
  ChevronDown,
  ChevronUp,
  UtensilsCrossed,
  Building2,
  Users,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { StatCard } from '@/components/ui';

const Hero3D = lazy(() => import('@/components/home/Hero3D'));

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [stats, setStats] = useState<{
    totalDonations: number;
    totalServings: number;
    totalWeightKg: number;
  }>({ totalDonations: 0, totalServings: 0, totalWeightKg: 0 });

  useEffect(() => {
    // Fetch real live impact counts from backend API
    fetch('/api/admin/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStats(data);
      })
      .catch(() => {
        // Fall back to zero (hidden when all zeros per spec)
      });
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const hasStats = stats.totalDonations > 0;

  const steps = [
    {
      num: '01',
      title: t('home.step1Title'),
      desc: t('home.step1Desc'),
      icon: ClipboardList,
    },
    {
      num: '02',
      title: t('home.step2Title'),
      desc: t('home.step2Desc'),
      icon: ShieldCheck,
    },
    {
      num: '03',
      title: t('home.step3Title'),
      desc: t('home.step3Desc'),
      icon: Truck,
    },
    {
      num: '04',
      title: t('home.step4Title'),
      desc: t('home.step4Desc'),
      icon: Camera,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800">
              <span className="h-2 w-2 rounded-sm bg-primary" aria-hidden="true" />
              <span>
                {t('home.roleDonor')} &bull; {t('home.roleNGO')} &bull; {t('home.roleDriver')}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-charcoal-800 sm:text-5xl sm:leading-[1.12]">
              {t('home.heroHeadline')}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-500 sm:text-lg">
              {t('home.heroSubtext')}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 rounded border border-primary-700 bg-primary px-6 py-3 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-primary-600 hover:shadow-card-hover"
              >
                <span>{t('home.ctaDonor')}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded border border-charcoal-200 bg-surface-raised px-6 py-3 text-sm font-semibold text-charcoal-800 shadow-sm transition-all duration-150 hover:border-primary-300 hover:bg-surface-sunken"
              >
                {t('home.ctaNGO')}
              </Link>
            </div>

            {/* Trust Highlights Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-charcoal-200/80 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs font-medium text-charcoal-600">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span>{t('home.step2Title')}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-charcoal-600">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-accent-200 bg-accent-50 text-accent-700">
                  <Truck className="h-4 w-4" />
                </span>
                <span>{t('home.step3Title')}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-charcoal-600">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
                  <Camera className="h-4 w-4" />
                </span>
                <span>{t('home.step4Title')}</span>
              </div>
            </div>
          </div>

          {/* Framed 3D Isometric Scene beside headline */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-charcoal-200 bg-surface-raised p-2.5 shadow-card">
              <div className="mb-2 flex items-center justify-between border-b border-charcoal-100 px-2 pb-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-primary" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-tight text-charcoal-700">
                    FoodBridge
                  </span>
                </div>
                <span className="rounded border border-charcoal-200 bg-surface-sunken px-2 py-0.5 font-mono text-[11px] font-medium text-charcoal-500">
                  {'EN / TE / TA / HI'}
                </span>
              </div>
              <Suspense
                fallback={
                  <div className="h-64 w-full animate-pulse-soft rounded-lg bg-surface-sunken sm:h-80 md:h-[360px]" />
                }
              >
                <Hero3D />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Real Live Count Strip (Hidden when empty per spec) */}
      {hasStats && (
        <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-charcoal-500">
              {t('home.liveStats')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              label={t('home.totalDonations')}
              value={stats.totalDonations}
              icon={<UtensilsCrossed className="h-5 w-5" />}
            />
            <StatCard
              label={t('home.totalServings')}
              value={stats.totalServings}
              icon={<Users className="h-5 w-5" />}
            />
            <StatCard
              label={t('home.totalWeight')}
              value={stats.totalWeightKg}
              unit="kg"
              icon={<Truck className="h-5 w-5" />}
            />
          </div>
        </section>
      )}

      {/* 4-Step How It Works */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded border border-charcoal-200 bg-surface-raised px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-700">
            {t('nav.howItWorks')}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-charcoal-800 sm:text-3xl">
            {t('home.howItWorksTitle')}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group flex flex-col justify-between rounded-lg border border-charcoal-200 bg-surface-raised p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-charcoal-400 group-hover:text-primary">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-charcoal-800">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-500">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Role Cards Band */}
      <section className="w-full border-y border-charcoal-200/80 bg-surface-sunken py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal-800 sm:text-3xl">
              {t('home.roleCardsTitle')}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Donor Role Card */}
            <div className="flex flex-col justify-between rounded-lg border border-charcoal-200 border-t-4 border-t-primary bg-surface-raised p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
                  <UtensilsCrossed className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal-800">
                  {t('home.roleDonor')}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                  {t('home.roleDonorDesc')}
                </p>
              </div>
              <div className="mt-6 border-t border-charcoal-100 pt-4">
                <Link
                  to="/for-donors"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-700"
                >
                  <span>{t('common.viewAll')}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* NGO Role Card */}
            <div className="flex flex-col justify-between rounded-lg border border-charcoal-200 border-t-4 border-t-accent bg-surface-raised p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded border border-accent-200 bg-accent-50 text-accent-700">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal-800">
                  {t('home.roleNGO')}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                  {t('home.roleNGODesc')}
                </p>
              </div>
              <div className="mt-6 border-t border-charcoal-100 pt-4">
                <Link
                  to="/for-ngos"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 hover:text-accent-800"
                >
                  <span>{t('common.viewAll')}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Driver Role Card */}
            <div className="flex flex-col justify-between rounded-lg border border-charcoal-200 border-t-4 border-t-charcoal-700 bg-surface-raised p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded border border-charcoal-200 bg-surface-sunken text-charcoal-800">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal-800">
                  {t('home.roleDriver')}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                  {t('home.roleDriverDesc')}
                </p>
              </div>
              <div className="mt-6 border-t border-charcoal-100 pt-4">
                <Link
                  to="/for-drivers"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-800 hover:text-primary"
                >
                  <span>{t('common.viewAll')}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
            <HelpCircle className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal-800 sm:text-3xl">
            {t('home.faqTitle')}
          </h2>
        </div>

        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`overflow-hidden rounded-lg border transition-all duration-150 ${
                  isOpen
                    ? 'border-primary-300 bg-surface-raised shadow-card'
                    : 'border-charcoal-200 bg-surface-raised hover:border-charcoal-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold text-charcoal-800 transition-colors hover:bg-surface-sunken/50 sm:px-5 sm:py-4"
                >
                  <span>{t(`home.faq${idx}Q`)}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border transition-colors ${
                      isOpen
                        ? 'border-primary-200 bg-primary-50 text-primary'
                        : 'border-charcoal-200 bg-surface-sunken text-charcoal-500'
                    }`}
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-charcoal-100 bg-surface px-5 py-4 text-sm leading-relaxed text-charcoal-600">
                    {t(`home.faq${idx}A`)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
