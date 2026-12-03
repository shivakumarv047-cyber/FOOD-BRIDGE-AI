import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full border-t-4 border-primary bg-charcoal-800 text-charcoal-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-primary-500 bg-primary text-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 16c0-4.5 4-8 9-8s9 3.5 9 8" />
                  <path d="M3 16h18" />
                  <path d="M8 16v3" />
                  <path d="M16 16v3" />
                  <circle cx="12" cy="5.5" r="1.5" fill="#f19a3e" stroke="none" />
                </svg>
              </span>
              <h2 className="font-display text-lg font-bold tracking-tight text-white">
                FoodBridge
              </h2>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-charcoal-300">
              {t("home.heroSubtext")}
            </p>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              {t("home.howItWorksTitle")}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 text-xs text-charcoal-300">
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  {t("nav.howItWorks")}
                </Link>
              </li>
              <li>
                <Link to="/for-donors" className="hover:text-white transition-colors">
                  {t("nav.forDonors")}
                </Link>
              </li>
              <li>
                <Link to="/for-ngos" className="hover:text-white transition-colors">
                  {t("nav.forNGOs")}
                </Link>
              </li>
              <li>
                <Link to="/for-drivers" className="hover:text-white transition-colors">
                  {t("nav.forDrivers")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
              {t("footer.contact")}
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-charcoal-300">
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  {t("footer.privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  {t("footer.termsOfService")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t("footer.contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-charcoal-700 pt-6 sm:flex-row">
          <p className="text-xs text-charcoal-400">
            {t("footer.copyright")}
          </p>
          <p className="text-xs font-mono text-charcoal-400">
            EN / TE / TA / HI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
