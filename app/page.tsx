"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { useLanguage } from './context/LanguageContext';

/* ---------- Carousel responsive breakpoints ---------- */
const quickLearnResponsive = {
  desktop: { breakpoint: { max: 4000, min: 1024 }, items: 5 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 3 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 2 },
};

/* ---------- Reusable Nav Buttons ---------- */
interface NavButtonsProps { onPrev: () => void; onNext: () => void; }
const NavButtons = ({ onPrev, onNext }: NavButtonsProps) => (
  <div className="flex gap-2 shrink-0">
    <button
      onClick={onPrev}
      aria-label="Previous"
      className="w-9 h-9 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary bg-white hover:bg-primary-container/10 active:scale-95 transition-all cursor-pointer shadow-sm hover:border-primary/30"
    >
      <span className="material-symbols-outlined text-base">arrow_back</span>
    </button>
    <button
      onClick={onNext}
      aria-label="Next"
      className="w-9 h-9 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary bg-white hover:bg-primary-container/10 active:scale-95 transition-all cursor-pointer shadow-sm hover:border-primary/30"
    >
      <span className="material-symbols-outlined text-base">arrow_forward</span>
    </button>
  </div>
);

export default function HomeDashboard() {
  const { t } = useLanguage();

  /* ---------- Local State ---------- */
  const [gullakBalance, setGullakBalance] = useState(1240);
  const [streakDays, setStreakDays] = useState(12);
  const [streakAdded, setStreakAdded] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  /* ---------- Carousel Ref ---------- */
  const quickLearnRef = useRef<React.ComponentRef<typeof Carousel>>(null);

  /* ---------- Handlers ---------- */
  const handleAddToGullak = () => {
    setGullakBalance(prev => prev + 10);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 2000);
    if (!streakAdded) {
      setStreakDays(prev => prev + 1);
      setStreakAdded(true);
    }
  };

  /* ---------- Data ---------- */
  const quickLearningCards = [
    {
      title: "5 Tips to Save Daily",
      views: "1.2k views",
      img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&auto=format&fit=crop"
    },
    {
      title: "What is a Stock?",
      views: "3.5k views",
      img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&auto=format&fit=crop"
    },
    {
      title: "FD vs Savings Account",
      views: "856 views",
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&auto=format&fit=crop"
    },
    {
      title: "Safe Digital Banking",
      views: "2.1k views",
      img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&auto=format&fit=crop"
    },
    {
      title: "Eco-Friendly Investing",
      views: "5.4k views",
      img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&auto=format&fit=crop"
    }
  ];

  return (
    <main className="w-full max-w-[1200px] mx-auto min-h-screen p-4 md:p-6 lg:pb-16 overflow-x-hidden opacity-0 animate-fade-up">

      {/* Confetti / Save Toast */}
      {confetti && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[120] bg-secondary text-white px-6 py-3 rounded-full shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined">celebration</span>
          Saved ₹10 successfully! Streaks updated.
        </div>
      )}

      {/* ── Welcome Header ── */}
      <section className="mb-10 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary">{t('namaste')}</h1>
            <p className="text-base text-on-surface-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-lg animate-float">potted_plant</span>
              {t('slogan')}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto min-w-0">
            <div className="hidden sm:flex items-center bg-white border border-outline-variant/50 rounded-full px-4 py-2 flex-1 min-w-0 max-w-xs focus-within:ring-2 focus-within:ring-secondary/20 transition-all">
              <span className="material-symbols-outlined text-outline text-xl">search</span>
              <input
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                className="bg-transparent border-none focus:ring-0 w-full min-w-0 text-sm px-3 placeholder:text-outline outline-none"
                placeholder={t('searchPlaceholder')}
                type="text"
              />
            </div>
            <Link
              href="/learn"
              className="flex items-center space-x-2 bg-secondary text-white px-5 py-3 rounded-full shadow-lg shadow-secondary/30 hover:shadow-xl hover:shadow-secondary/40 hover:-translate-y-0.5 active:scale-95 transition-all text-sm font-semibold shrink-0"
            >
              <span className="material-symbols-outlined">smart_toy</span>
              <span>{t('askAI')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bento Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-12 overflow-hidden">

        {/* Continue Learning card */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/30 flex flex-col sm:flex-row gap-6 min-w-0 overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-secondary-container/50 text-on-secondary-container text-xs font-bold px-3 py-1 rounded-full border border-secondary/10">
                  Basics
                </span>
                <span className="text-xs text-on-surface-variant font-medium">Module 2 of 5</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-primary mb-2">
                How Compound Interest Works
              </h3>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                See how your small savings of ₹10 can become ₹1,00,000 over time.
              </p>
            </div>
            <div>
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-semibold">{t('courseProgress')}</span>
                  <span className="text-secondary font-bold">65%</span>
                </div>
                <div className="w-full bg-secondary-container/30 h-3 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full transition-all duration-1000" style={{ width: '65%' }} />
                </div>
              </div>
              <Link
                href="/learn"
                className="inline-block bg-secondary text-white font-bold px-8 py-3.5 rounded-full transition-all hover:bg-on-secondary-container hover:shadow-lg active:scale-95 text-sm"
              >
                {t('continueLesson')}
              </Link>
            </div>
          </div>

          <div className="w-full sm:w-48 md:w-56 aspect-square rounded-2xl overflow-hidden relative group shrink-0 shadow-inner bg-slate-100 self-center sm:self-auto">
            <img
              alt="Compound Interest Lesson Card"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://images.unsplash.com/photo-1532619187608-e5375cab36aa?w=600&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 scale-90 group-hover:scale-100 transition-transform">
                <span
                  className="material-symbols-outlined text-secondary text-4xl translate-x-0.5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Gullak / Savings card */}
        <div className="lg:col-span-4 eco-gradient rounded-3xl p-6 md:p-8 shadow-sm border border-secondary/10 flex flex-col items-center text-center hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-9xl text-secondary">eco</span>
          </div>

          <div onClick={handleAddToGullak} className="cursor-pointer mb-5 relative group/icon">
            <div className="absolute inset-0 bg-secondary/10 blur-2xl rounded-full scale-0 group-hover/icon:scale-150 transition-transform duration-700" />
            <span
              className="material-symbols-outlined text-secondary text-7xl relative z-10 animate-float"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              savings
            </span>
            <div className="absolute -top-1 -right-1 bg-white rounded-full p-1 shadow-md border border-secondary/10 flex items-center">
              <span className="material-symbols-outlined text-secondary text-sm font-bold">eco</span>
            </div>
          </div>

          <h3 className="font-display text-lg font-bold text-primary mb-1">{t('gullakBalance')}</h3>
          <p className="font-display text-5xl font-extrabold text-secondary mb-4 tracking-tight">₹{gullakBalance}</p>

          <div className="flex items-center space-x-2 bg-white px-5 py-2.5 rounded-full mb-6 shadow-sm border border-secondary/5 hover:border-orange-200 transition-colors">
            <span
              className="material-symbols-outlined text-orange-500 animate-float"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <span className="text-xs font-bold text-on-surface">{streakDays} Day Streak!</span>
          </div>

          <button
            onClick={handleAddToGullak}
            className="w-full bg-secondary text-white font-bold py-4 rounded-2xl shadow-lg shadow-secondary/20 hover:bg-on-secondary-container hover:shadow-xl transition-all active:scale-[0.98] cursor-pointer"
          >
            {t('addToGullak')}
          </button>

          <p className="text-[11px] text-on-surface-variant mt-4 italic opacity-75">{t('oceanQuote')}</p>
        </div>
      </div>

      {/* ── Quick Learning Carousel ── */}
      <section className="mb-12 overflow-hidden">
        <div className="flex justify-between items-center mb-6 px-1">
          <h2 className="font-display text-2xl font-bold text-primary">{t('quickLearning')}</h2>
          <div className="flex items-center gap-3">
            <NavButtons
              onPrev={() => quickLearnRef.current?.previous(1)}
              onNext={() => quickLearnRef.current?.next(1)}
            />
            <Link
              href="/learn"
              className="text-secondary font-bold text-sm hover:underline underline-offset-4 transition-all hidden sm:inline"
            >
              {t('viewAll')}
            </Link>
          </div>
        </div>

        <Carousel
          ref={quickLearnRef}
          responsive={quickLearnResponsive}
          infinite
          swipeable
          draggable
          keyBoardControl
          showDots={false}
          arrows={false}
          itemClass="px-2"
          containerClass="carousel-container overflow-hidden"
        >
          {quickLearningCards.map((card, idx) => (
            <Link key={idx} href="/learn" className="group cursor-pointer block">
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden mb-3 shadow-sm border border-outline-variant/30 transition-all group-hover:-translate-y-1.5 group-hover:shadow-xl">
                <img
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={card.img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-xs font-semibold">
                  <span className="material-symbols-outlined text-sm">visibility</span>
                  <span>{card.views}</span>
                </div>
              </div>
              <h4 className="text-sm font-bold text-on-surface line-clamp-1 px-1 group-hover:text-secondary transition-colors">
                {card.title}
              </h4>
            </Link>
          ))}
        </Carousel>

        {/* Mobile "View All" link */}
        <div className="flex justify-end mt-4 sm:hidden px-1">
          <Link href="/learn" className="text-secondary font-bold text-sm hover:underline underline-offset-4 transition-all">
            {t('viewAll')}
          </Link>
        </div>
      </section>

      {/* ── Banking Knowledge Grid ── */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6 px-1">
          <h2 className="font-display text-2xl font-bold text-primary">{t('navKnowledge')}</h2>
          <Link
            href="/banking-knowledge"
            className="text-secondary font-bold text-sm hover:underline underline-offset-4 transition-all"
          >
            {t('bankingGuides')}
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/30 hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-secondary flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined animate-float">policy</span> Top Common Guides
              </h4>
              <div className="space-y-3">
                {[
                  "Digital Banking Safety Protocol",
                  "Eco-Saver High Yield Rules",
                  "Govt Schemes: Sukanya Samriddhi",
                  "PM Jan Dhan Yojana Guide"
                ].map((item, index) => (
                  <Link
                    key={index}
                    href="/banking-knowledge"
                    className="flex items-center justify-between p-4 bg-surface rounded-2xl hover:bg-secondary-container/30 border border-transparent hover:border-secondary/10 transition-all cursor-pointer group"
                  >
                    <span className="text-sm font-semibold text-on-surface-variant group-hover:text-primary transition-colors">
                      {item}
                    </span>
                    <span className="material-symbols-outlined text-secondary text-sm group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-secondary-container/20 rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-secondary/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform duration-1000 pointer-events-none">
                <span className="material-symbols-outlined text-[120px]">eco</span>
              </div>
              <div className="relative z-10 space-y-3">
                <h4 className="font-display font-bold text-primary text-xl">All About Appna Bank</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Our mission is to empower rural India through digital literacy and sustainable financial tools.
                  Every transaction helps us plant real trees in partner communities.
                </p>
              </div>
              <Link
                href="/about"
                className="relative z-10 flex items-center gap-2 text-secondary font-bold hover:gap-3 transition-all underline decoration-2 underline-offset-8 mt-6"
              >
                Read our Mission <span className="material-symbols-outlined text-lg">launch</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Two-Column Footer Preview ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">

        {/* Stock Market Knowledge */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-primary px-1">{t('marketBasics')}</h2>
          <div className="bg-primary text-white rounded-3xl p-6 md:p-8 shadow-xl shadow-primary/10 relative overflow-hidden group min-h-[320px] flex flex-col justify-between">
            <div className="absolute -bottom-8 -right-8 opacity-10 group-hover:rotate-12 transition-transform duration-500 pointer-events-none">
              <span className="material-symbols-outlined text-[160px] text-white">trending_up</span>
            </div>
            <div className="mb-4 relative z-10">
              <h4 className="text-sm font-bold flex items-center gap-2 text-secondary-container uppercase">
                <span className="material-symbols-outlined animate-float">stars</span> {t('basicQuestions')}
              </h4>
            </div>
            <div className="space-y-3 relative z-10">
              {[
                "Why do stock prices go up or down?",
                "Lecture 1: Intro to Sensex & Nifty",
                "Lecture 2: Understanding Dividends"
              ].map((item, idx) => (
                <Link
                  key={idx}
                  href="/learn"
                  className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl cursor-pointer hover:bg-white/20 transition-all border border-white/5"
                >
                  <span className="material-symbols-outlined text-secondary-container text-lg">
                    {idx === 0 ? 'help' : 'play_circle'}
                  </span>
                  <p className="text-xs font-bold leading-tight">{item}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Learning Panels */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-primary px-1">{t('premiumBlogs')}</h2>
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Premium Panel 1 */}
              <div className="bg-white border border-secondary/20 p-6 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-lg transition-all group">
                <div className="space-y-2">
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-widest bg-secondary-container/40 px-3 py-1 rounded-full">
                    {t('starterPlan')}
                  </span>
                  <p className="text-sm font-bold text-primary leading-tight mt-4">{t('advisorAccess')}</p>
                  <p className="text-[11px] text-on-surface-variant">{t('unlockAdvisor')}</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">₹50</span>
                  <Link
                    href="/banking-knowledge"
                    className="bg-secondary text-white w-9 h-9 rounded-full flex items-center justify-center shadow-md shadow-secondary/20 hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined leading-none">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>

              {/* Premium Panel 2 */}
              <div className="bg-white border border-outline-variant/30 p-6 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-lg transition-all group">
                <div className="space-y-2">
                  <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest bg-surface-container-low px-3 py-1 rounded-full">
                    Latest Blog
                  </span>
                  <p className="text-sm font-bold text-primary leading-tight mt-4">Eco-Investing 101</p>
                  <p className="text-[11px] text-on-surface-variant">Green funds for your goals</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-bold text-secondary group-hover:underline underline-offset-4">
                    {t('readArticle')}
                  </span>
                  <Link
                    href="/learn"
                    className="bg-primary text-white w-9 h-9 rounded-full grid place-items-center shadow-md shadow-primary/10 hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px] leading-none">
                      menu_book
                    </span>
                  </Link>
                </div>
              </div>

            </div>

            {/* Farmer Guide Box */}
            <Link
              href="/banking-knowledge"
              className="bg-white border border-outline-variant/30 p-5 rounded-2xl flex items-center justify-between hover:border-secondary/40 hover:bg-secondary-container/5 transition-all cursor-pointer group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary-container/30 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">import_contacts</span>
                </div>
                <span className="font-bold text-sm text-primary">{t('farmerGuide')}</span>
              </div>
              <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}