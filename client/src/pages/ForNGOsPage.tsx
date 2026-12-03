import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight } from 'lucide-react';

const ForNGOsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-charcoal-200 border-t-4 border-t-accent bg-surface-raised p-6 shadow-card sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded border border-accent-200 bg-accent-50 text-accent-700">
            <Building2 className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal-800">
            {t('forNGOs.title')}
          </h1>
          <p className="mt-2 text-base font-medium text-accent-700">
            {t('forNGOs.subtitle')}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
            {t('forNGOs.intro')}
          </p>
        </div>

        <ol className="mt-8 space-y-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <li
              key={n}
              className="flex items-center gap-4 rounded-lg border border-charcoal-200 bg-surface-raised p-5 shadow-card transition-all duration-150 hover:border-accent-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-accent-700 bg-accent font-mono text-xs font-bold text-white">
                {String(n).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium leading-relaxed text-charcoal-700">
                {t(`forNGOs.step${n}`)}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <Link
            to="/register"
            className="group inline-flex items-center gap-2 rounded border border-primary-700 bg-primary px-6 py-3 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-primary-600 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <span>{t('home.ctaNGO')}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForNGOsPage;
