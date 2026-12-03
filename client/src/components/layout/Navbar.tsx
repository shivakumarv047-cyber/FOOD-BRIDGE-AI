import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X, User, LogOut, Settings, ChevronDown } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavbarProps {
  isLoggedIn?: boolean;
  user?: {
    name: string;
    avatar?: string;
  };
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isLoggedIn = false,
  user,
  onLogout,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/how-it-works", label: t("nav.howItWorks") },
    { to: "/for-donors", label: t("nav.forDonors") },
    { to: "/for-ngos", label: t("nav.forNGOs") },
    { to: "/for-drivers", label: t("nav.forDrivers") },
    { to: "/contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-user-menu]")) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [navigate]);

  const activeLinkClass =
    "text-primary-700 bg-primary-50/70 border-b-2 border-primary font-semibold";
  const inactiveLinkClass =
    "text-charcoal-600 hover:text-primary hover:bg-surface-sunken/70 border-b-2 border-transparent";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-charcoal-200/80 bg-surface-raised shadow-navbar">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Emblem + Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-xl font-bold tracking-tight text-charcoal-800 transition-colors hover:text-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-primary-600 bg-primary text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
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
          <span className="font-display tracking-tight text-primary-800">FoodBridge</span>
        </Link>

        {/* Center: Desktop Nav Links */}
        <div className="hidden items-center gap-1.5 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `rounded-t px-3 py-2 text-sm font-medium transition-all duration-150 ${
                  isActive ? activeLinkClass : inactiveLinkClass
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right: Language + Auth */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          {isLoggedIn && user ? (
            <div className="relative" data-user-menu>
              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded border border-charcoal-200 px-2 py-1.5 text-sm text-charcoal hover:bg-surface-sunken focus:outline-none focus:ring-2 focus:ring-primary"
                aria-haspopup="true"
                aria-expanded={isUserMenuOpen}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded bg-primary-100 text-primary-700">
                  <User className="h-4 w-4" />
                </div>
                <span className="hidden lg:inline">{user.name}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {isUserMenuOpen && (
                <div
                  className="absolute right-0 z-50 mt-1 w-48 border border-charcoal-200 bg-surface-raised shadow-modal rounded"
                >
                  <Link
                    to="/donor"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-surface-sunken"
                  >
                    <User className="h-4 w-4" />
                    {t("nav.dashboard")}
                  </Link>
                  <Link
                    to="/donor/settings"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-surface-sunken"
                  >
                    <Settings className="h-4 w-4" />
                    {t("nav.settings")}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      onLogout?.();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-error hover:bg-surface-sunken"
                  >
                    <LogOut className="h-4 w-4" />
                    {t("nav.logout")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2.5 sm:flex">
              <Link
                to="/login"
                className="rounded border border-charcoal-200 bg-surface-raised px-4 py-1.5 text-sm font-medium text-charcoal-700 hover:border-primary hover:text-primary hover:bg-primary-50/40 transition-all duration-150"
              >
                {t("nav.login")}
              </Link>
              <Link
                to="/register"
                className="rounded border border-primary-700 bg-primary px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-600 transition-all duration-150"
              >
                {t("nav.register")}
              </Link>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="flex items-center justify-center p-2 text-charcoal md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-charcoal-200 bg-surface-raised md:hidden">
          <div className="flex flex-col px-4 py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `border-l-2 px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "border-primary text-primary bg-primary-50/50"
                      : "border-transparent text-charcoal hover:text-primary"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 border-t border-charcoal-100 pt-3">
              <div className="px-3 pb-3 sm:hidden">
                <LanguageSwitcher />
              </div>
              {!isLoggedIn && (
                <div className="flex flex-col gap-2 px-3">
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded border border-primary px-4 py-2 text-center text-sm font-medium text-primary hover:bg-primary-50"
                  >
                    {t("nav.login")}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded bg-primary px-4 py-2 text-center text-sm font-medium text-white hover:bg-primary-600"
                  >
                    {t("nav.register")}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
