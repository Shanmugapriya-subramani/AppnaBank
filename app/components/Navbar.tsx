"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', labelKey: 'navHome' as const },
    { href: '/about', labelKey: 'navAbout' as const },
    { href: '/learn', labelKey: 'navLearn' as const },
    { href: '/banking-knowledge', labelKey: 'navKnowledge' as const },
  ];

  const languages = [
    { code: 'en' as const, label: 'English' },
    { code: 'hi' as const, label: 'Hindi (हिंदी)' },
    { code: 'bn' as const, label: 'Bengali (বাংলা)' }
  ];

  const currentLangLabel = languages.find(l => l.code === language)?.label || 'English';

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 border-b ${scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-outline-variant/30'
        : 'bg-transparent border-transparent'
        }`}
    >
      <div className="flex justify-between items-center w-full px-6 max-w-[1200px] mx-auto h-full">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            {/* <span className="material-symbols-outlined text-secondary text-3xl transition-transform group-hover:scale-115" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance
            </span> */}
            <span className="font-display text-2xl font-bold text-primary tracking-tight">
              Appna <span className="text-secondary">Bank</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${isActive
                    ? 'bg-secondary-container/40 text-secondary'
                    : 'text-on-surface-variant hover:text-secondary hover:bg-secondary-container/20'
                    }`}
                >
                  {t(link.labelKey)}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Desktop Action Widgets — hidden on mobile */}
        <div className="hidden lg:flex items-center space-x-3">
          {/* Language Toggle — compact icon+code */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              onBlur={() => setTimeout(() => setLangOpen(false), 200)}
              title="Change language"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-on-surface-variant border border-outline-variant/40 hover:border-secondary hover:text-secondary hover:bg-secondary-container/10 transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base leading-none">language</span>
              <span className="uppercase tracking-wide">{language}</span>
            </button>

            {langOpen && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-outline-variant rounded-xl shadow-xl z-50 animate-fade-up">
                <div className="py-1.5">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer flex items-center justify-between ${language === lang.code
                          ? 'font-bold text-secondary bg-secondary-container/30'
                          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-secondary'
                        }`}
                    >
                      <span>{lang.label}</span>
                      {language === lang.code && (
                        <span className="material-symbols-outlined text-xs font-bold text-secondary">check</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Search */}
            <button className="material-symbols-outlined text-on-surface-variant hover:bg-secondary-container/40 p-2 rounded-full transition-all active:scale-95 cursor-pointer">
              search
            </button>

            {/* Notifications */}
            <button className="material-symbols-outlined text-on-surface-variant hover:bg-secondary-container/40 p-2 rounded-full transition-all active:scale-95 relative cursor-pointer">
              notifications
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
            </button>

            {/* Profile */}
            <Link
              href="/login"
              className="w-10 h-10 ml-2 rounded-full overflow-hidden border-2 border-secondary p-0.5 hover:ring-4 hover:ring-secondary/10 transition-all cursor-pointer block"
            >
              <img
                alt="User Profile"
                className="w-full h-full object-cover rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGkr2PPMQX-N_otFWp-8-PP26BcBTu3P4BIam_V13nIGbAvtue4SMEqO9AbkqMqJAqJAttUjlikrTL1XZGMG_XTF20Q_cS8Inm5kuYjmqiFNTg5JQksVmm2sCDBttRs-f24u9Lx_Md2iLtxOcYP43eyyM3JIUqTCq7skD675he_z_-FcejPH-z13-ZdpvUZ-1on5l4IKAU8aSyPwegbC3f-7z2y19qQzRlr0I2QnLENtEqJwtprW2nYRE59UJEhSX3AaYZsng52bY4"
              />
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger — only visible on mobile, hidden on desktop */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden flex items-center justify-center text-primary p-2 cursor-pointer rounded-full hover:bg-surface-container-high transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Nav Overlay Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white/97 backdrop-blur-lg z-45 animate-fade-up border-t border-outline-variant/30 flex flex-col overflow-y-auto">
          {/* Mobile Profile Strip */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-outline-variant/20 bg-surface-container-low/60">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-11 h-11 rounded-full overflow-hidden border-2 border-secondary p-0.5 flex-shrink-0"
            >
              <img
                alt="User Profile"
                className="w-full h-full object-cover rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGkr2PPMQX-N_otFWp-8-PP26BcBTu3P4BIam_V13nIGbAvtue4SMEqO9AbkqMqJAqJAttUjlikrTL1XZGMG_XTF20Q_cS8Inm5kuYjmqiFNTg5JQksVmm2sCDBttRs-f24u9Lx_Md2iLtxOcYP43eyyM3JIUqTCq7skD675he_z_-FcejPH-z13-ZdpvUZ-1on5l4IKAU8aSyPwegbC3f-7z2y19qQzRlr0I2QnLENtEqJwtprW2nYRE59UJEhSX3AaYZsng52bY4"
              />
            </Link>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-on-surface truncate">Priya Karthik</p>
              <p className="text-xs text-on-surface-variant truncate">priya@appnabank.in</p>
            </div>
            <div className="flex items-center gap-1">
              <button className="material-symbols-outlined text-on-surface-variant p-2 rounded-full hover:bg-secondary-container/30 transition-colors cursor-pointer">
                search
              </button>
              <button className="material-symbols-outlined text-on-surface-variant p-2 rounded-full hover:bg-secondary-container/30 transition-colors relative cursor-pointer">
                notifications
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col px-4 pt-4 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-base font-bold transition-all ${isActive
                      ? 'bg-secondary-container/50 text-secondary'
                      : 'text-on-surface-variant hover:text-secondary hover:bg-secondary-container/20'
                    }`}
                >
                  {t(link.labelKey)}
                </Link>
              );
            })}
          </nav>

          {/* Language + CTA */}
          <div className="px-4 pt-3 mt-auto pb-8 flex flex-col space-y-3 border-t border-outline-variant/20 mt-4">
            <div className="flex items-center gap-2 px-2 pt-3">
              <span className="material-symbols-outlined text-base text-on-surface-variant">language</span>
              <div className="flex gap-1.5">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide transition-all cursor-pointer ${language === l.code
                        ? 'bg-secondary text-white'
                        : 'bg-surface-container-high text-on-surface-variant hover:bg-secondary-container/30'
                      }`}
                  >
                    {l.code}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full py-4 bg-primary text-on-primary rounded-full text-center font-bold shadow-lg shadow-primary/20 hover:opacity-90 active:scale-98 transition-all block"
            >
              Get Started / Log In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
