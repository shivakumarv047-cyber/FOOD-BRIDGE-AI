import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ClipboardList,
  ShieldCheck,
  List,
  HandHeart,
  Truck,
  KeyRound,
  PackageCheck,
  Camera,
} from 'lucide-react';

const stepIcons = [
  ClipboardList,
  ShieldCheck,
  List,
  HandHeart,
  Truck,
  KeyRound,
  PackageCheck,
  Camera,
];

const HowItWorksPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-800">
            {t('nav.howItWorks')}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-charcoal-800 sm:text-4xl">
            {t('howItWorks.title')}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-charcoal-500">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const Icon = stepIcons[n - 1];
            return (
              <div
                key={n}
                className="flex gap-4 rounded-lg border border-charcoal-200 bg-surface-raised p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover"
              >
                <div className="flex shrink-0 flex-col items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded border border-primary-700 bg-primary font-mono text-xs font-bold text-white">
                    {String(n).padStart(2, '0')}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-charcoal-800">
                    {t(`howItWorks.step${n}Title`)}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-500">
                    {t(`howItWorks.step${n}Desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;
