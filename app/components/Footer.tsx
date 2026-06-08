"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);

  const languages = [
    { code: 'en' as const, label: 'English' },
    { code: 'hi' as const, label: 'Hindi (हिंदी)' },
    { code: 'bn' as const, label: 'Bengali (বাংলা)' }
  ];

  const currentLangLabel = languages.find(l => l.code === language)?.label || 'English';

  return (
    <footer className="w-full pt-16 pb-8 px-6 bg-tertiary text-on-tertiary mt-auto">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Main Content Layout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/10 pb-12 mb-6">
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl font-bold text-white block">
              Appna Bank
            </Link>
            <p className="text-sm text-surface-dim/60 max-w-sm leading-relaxed">
              Banking built for the Bharat of tomorrow. Honest, accessible, and intelligent.
            </p>
          </div>
          
          {/* Quick Legal Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link href="/privacy" className="text-sm text-surface-dim/80 hover:text-secondary-fixed transition-colors font-medium">
              {t('privacyPolicy')}
            </Link>
            <Link href="/terms" className="text-sm text-surface-dim/80 hover:text-secondary-fixed transition-colors font-medium">
              {t('termsOfService')}
            </Link>
            <Link href="/security" className="text-sm text-surface-dim/80 hover:text-secondary-fixed transition-colors font-medium">
              {t('security')}
            </Link>
            <Link href="/help" className="text-sm text-surface-dim/80 hover:text-secondary-fixed transition-colors font-medium">
              {t('helpCenter')}
            </Link>
          </div>
        </div>

        {/* Lower Metadata Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Localized Language Selector button */}
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              onBlur={() => setTimeout(() => setLangOpen(false), 200)}
              className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold"
            >
              <span className="material-symbols-outlined text-lg">language</span>
              <span>{currentLangLabel}</span>
              <span className={`material-symbols-outlined text-sm transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            {langOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-48 bg-white border border-outline-variant rounded-xl shadow-xl z-50 animate-fade-up">
                <div className="py-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer flex items-center justify-between ${
                        language === lang.code 
                          ? 'font-bold text-secondary bg-secondary-container/30' 
                          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-secondary'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {language === lang.code && (
                        <span className="material-symbols-outlined text-sm font-bold text-secondary">check</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Social Quick Shortcuts */}
          <div className="flex items-center gap-4 text-white/60">
            <span className="text-xs font-semibold">© {new Date().getFullYear()} Appna Bank. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
