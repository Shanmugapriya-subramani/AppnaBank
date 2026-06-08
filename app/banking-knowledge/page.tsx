"use client";

import React, { useState, useRef } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { useLanguage } from '../context/LanguageContext';

/* ---------- Carousel responsive breakpoints ---------- */
const schemesResponsive = {
  desktop: { breakpoint: { max: 4000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

const banksResponsive = {
  desktop: { breakpoint: { max: 4000, min: 1100 }, items: 4 },
  tablet: { breakpoint: { max: 1100, min: 640 }, items: 2 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

const plansResponsive = {
  desktop: { breakpoint: { max: 4000, min: 1024 }, items: 4 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

/* ---------- Reusable header nav buttons ---------- */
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

export default function BankingKnowledgePage() {
  const { t } = useLanguage();

  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [phishingModal, setPhishingModal] = useState(false);

  // Carousel refs for external nav control
  const schemesCarouselRef = useRef<React.ComponentRef<typeof Carousel>>(null);
  const banksCarouselRef = useRef<React.ComponentRef<typeof Carousel>>(null);
  const plansCarouselRef = useRef<React.ComponentRef<typeof Carousel>>(null);

  const schemesList = [
    {
      title: "PM Jan Dhan Yojana",
      icon: "account_balance_wallet",
      description: "Zero-balance savings account for everyone. Includes free accident insurance and easy access to direct benefit transfer subsidies.",
      tag: "Simple & Accessible",
      tagIcon: "verified"
    },
    {
      title: "Sukanya Samriddhi",
      icon: "child_care",
      description: "Highest interest rates for your daughter's future. Tax-free savings for education and marriage goals.",
      tag: "High Returns",
      tagIcon: "trending_up"
    },
    {
      title: "Atal Pension Yojana",
      icon: "elderly",
      description: "Guaranteed monthly pension after 60. Start with small monthly contributions and retire with peace of mind.",
      tag: "Pension Security",
      tagIcon: "security"
    }
  ];

  const premiumPlansList = [
    {
      title: "Mastering Bull & Bear Markets",
      price: "₹10",
      description: "Understand market cycles and profit from both growth and correction phases.",
      imgUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop"
    },
    {
      title: "Advanced Portfolio Secrets",
      price: "₹20",
      description: "Diversification tactics and risk management used by institutional traders.",
      imgUrl: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=600&auto=format&fit=crop"
    },
    {
      title: "Wealth Builder Strategies",
      price: "₹30",
      description: "A step-by-step roadmap to long-term financial independence through SIPs.",
      imgUrl: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=600&auto=format&fit=crop"
    },
    {
      title: "Personal Advisor Access",
      price: "₹50",
      description: "One-on-one expert chat sessions to review your specific investment goals.",
      imgUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop"
    }
  ];

  const bankDetails = {
    sbi: {
      name: "State Bank of India (SBI)",
      type: "Public Sector (Govt Owned)",
      advantages: [
        "Maximum safety backed by Govt of India",
        "Over 22,000+ branches and 58,000+ ATMs",
        "Lowest minimum balance requirements (₹0 to ₹1000)"
      ]
    },
    hdfc: {
      name: "HDFC Bank",
      type: "Private Sector (Premium)",
      advantages: [
        "Best-in-class internet and mobile banking features",
        "Instant digital account opening and paperless processes",
        "Excellent high-speed customer support networks"
      ]
    },
    icici: {
      name: "ICICI Bank",
      type: "Private Sector (Innovative)",
      advantages: [
        "Highly user-friendly iMobile application suite",
        "Premium benefits, travel card options, and rewards points",
        "Fast loan disbursements for pre-approved salary accounts"
      ]
    },
    axis: {
      name: "Axis Bank",
      type: "Private Sector (Retail & Rewards)",
      advantages: [
        "Excellent retail credit card reward options",
        "Robust mobile application & WhatsApp banking integration",
        "Extensive network of 4,800+ domestic branches"
      ]
    },
    pnb: {
      name: "Punjab National Bank (PNB)",
      type: "Public Sector (Govt Owned)",
      advantages: [
        "Strong presence in semi-urban & rural areas",
        "Attractive interest rates on long-term fixed deposits",
        "Variety of government scheme integrations (PPF, SSY)"
      ]
    }
  };

  const banksList = [
    {
      key: 'sbi',
      name: "State Bank of India (SBI)",
      description: "India's largest public institution. Best for absolute safety and massive rural reach.",
      isPublic: true,
      icon: "account_balance",
      savingsInt: "2.70% - 3.00%",
      fdRate: "6.80% - 7.10%"
    },
    {
      key: 'hdfc',
      name: "HDFC Bank",
      description: "Leader in premium private banking. Best for tech-savvy users and swift customer apps.",
      isPublic: false,
      icon: "corporate_fare",
      savingsInt: "3.00% - 3.50%",
      fdRate: "6.60% - 7.25%"
    },
    {
      key: 'icici',
      name: "ICICI Bank",
      description: "Pioneer in retail banking technology. Outstanding mobile software suite and perks.",
      isPublic: false,
      icon: "trending_up",
      savingsInt: "3.00% - 3.50%",
      fdRate: "6.70% - 7.20%"
    },
    {
      key: 'axis',
      name: "Axis Bank",
      description: "Third largest private sector bank. Known for customized credit card rewards and strong digital services.",
      isPublic: false,
      icon: "credit_card",
      savingsInt: "3.00% - 3.50%",
      fdRate: "6.70% - 7.10%"
    },
    {
      key: 'pnb',
      name: "Punjab National Bank (PNB)",
      description: "India's second largest public bank. Great trust factor, lower charges, and strong presence in North India.",
      isPublic: true,
      icon: "account_balance",
      savingsInt: "2.70% - 3.00%",
      fdRate: "6.75% - 7.25%"
    }
  ];

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10 pb-24 w-full overflow-x-hidden">
      {/* Phishing Security Modal Alert popup */}
      {phishingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full border border-error/20 shadow-2xl space-y-6 animate-fade-up">
            <div className="flex items-center gap-3 text-error">
              <span className="material-symbols-outlined text-4xl animate-bounce">security</span>
              <h3 className="font-display text-xl font-extrabold">Appna Security Protocol</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              **REMEMBER**: Appna Bank or any reputable Indian banking institution will **NEVER** ask for your 4-digit card PIN, UPI PIN, passwords, or SMS OTP over a phone call, email, or message.
            </p>
            <div className="bg-error/5 p-4 rounded-2xl border border-error/10 text-xs text-error font-bold leading-relaxed">
              If you receive a suspicious call claiming to update your Aadhaar or block your card, hang up immediately!
            </div>
            <button
              onClick={() => setPhishingModal(false)}
              className="w-full py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-container active:scale-95 transition-all cursor-pointer text-sm"
            >
              I Understand. Stay Secure
            </button>
          </div>
        </div>
      )}

      {/* Hero Title Section */}
      <header className="mb-12 animate-fade-up">
        <h1 className="font-display text-4xl lg:text-5xl font-extrabold text-primary mb-4 leading-tight">
          Empowering Your <br className="hidden md:block" />
          <span className="text-secondary">Financial Journey</span>
        </h1>
        <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
          Master the basics of Indian banking. Learn about top institutions, government schemes, and start your path to wealth with confidence.
        </p>
      </header>

      {/* 1. Key Government Schemes */}
      <section className="mb-16 animate-fade-up stagger-1">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Key Government Schemes</h2>
            <p className="text-xs text-on-surface-variant mt-1">Secure your future with government-backed savings</p>
          </div>
          <NavButtons
            onPrev={() => schemesCarouselRef.current?.previous(1)}
            onNext={() => schemesCarouselRef.current?.next(1)}
          />
        </div>

        <Carousel
          ref={schemesCarouselRef}
          responsive={schemesResponsive}
          infinite
          swipeable
          draggable
          keyBoardControl
          showDots={false}
          arrows={false}
          itemClass="px-3"
          containerClass="carousel-container"
        >
          {schemesList.map((scheme, i) => (
            <div
              key={i}
              className="interactive-card bg-white rounded-2xl p-6 border border-outline-variant/60 shadow-sm hover:border-secondary border-l-4 border-l-secondary flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-3xl">{scheme.icon}</span>
                  </div>
                  <h3 className="font-bold text-base text-primary">{scheme.title}</h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {scheme.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-secondary font-bold text-[10px] uppercase tracking-wider mt-6 pt-4 border-t border-outline-variant/10">
                <span className="material-symbols-outlined text-sm">{scheme.tagIcon}</span> {scheme.tag}
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* 2. Top 5 Indian Banks Comparison */}
      <section className="mb-16 animate-fade-up stagger-2">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Top 5 Indian Banks Comparison</h2>
            <p className="text-xs text-on-surface-variant mt-1">Leading choices for your first savings bank account</p>
          </div>
          <NavButtons
            onPrev={() => banksCarouselRef.current?.previous(1)}
            onNext={() => banksCarouselRef.current?.next(1)}
          />
        </div>

        <Carousel
          ref={banksCarouselRef}
          responsive={banksResponsive}
          infinite
          swipeable
          draggable
          keyBoardControl
          showDots={false}
          arrows={false}
          itemClass="px-3"
          containerClass="carousel-container"
        >
          {banksList.map((bank) => (
            <div
              key={bank.key}
              className="interactive-card bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/50 hover:border-primary/20 flex flex-col group justify-between h-full"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${bank.isPublic
                    ? 'bg-primary-fixed/20 text-primary group-hover:bg-primary group-hover:text-white'
                    : 'bg-secondary-container/20 text-secondary group-hover:bg-secondary group-hover:text-white'
                    }`}>
                    <span className="material-symbols-outlined text-2xl">{bank.icon}</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider ${bank.isPublic
                    ? 'bg-primary-fixed text-on-primary-fixed'
                    : 'bg-secondary-container text-on-secondary-container'
                    }`}>
                    {bank.isPublic ? 'Public Sector' : 'Private Sector'}
                  </span>
                </div>
                <h3 className="font-bold text-base text-on-surface group-hover:text-primary transition-colors">{bank.name}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">{bank.description}</p>
                <div className="space-y-2 border-t border-outline-variant/30 pt-4 text-xs font-semibold">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Savings Int.</span>
                    <span className="text-primary font-bold">{bank.savingsInt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">FD Rate (1yr)</span>
                    <span className="text-primary font-bold">{bank.fdRate}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedBank(bank.key)}
                className="w-full mt-6 py-3 rounded-xl bg-surface-container-high text-primary font-bold text-xs hover:bg-primary hover:text-white transition-all cursor-pointer"
              >
                Compare Benefits
              </button>
            </div>
          ))}
        </Carousel>

        {/* Dynamic Comparison Panel based on selected card */}
        {selectedBank && (
          <div className="mt-8 bg-white border border-secondary/20 p-6 md:p-8 rounded-3xl shadow-sm animate-fade-up">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-display text-xl font-bold text-primary">{bankDetails[selectedBank as keyof typeof bankDetails].name} Advantages</h4>
                <p className="text-xs text-on-surface-variant mt-1">Classification: {bankDetails[selectedBank as keyof typeof bankDetails].type}</p>
              </div>
              <button
                onClick={() => setSelectedBank(null)}
                className="text-on-surface-variant hover:text-primary cursor-pointer flex items-center p-1 rounded-full hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <ul className="space-y-3.5">
              {bankDetails[selectedBank as keyof typeof bankDetails].advantages.map((adv, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-medium">
                  <span className="material-symbols-outlined text-secondary text-lg mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Essential Banking Basics */}
      <section className="mb-16 animate-fade-up stagger-3">
        <h2 className="font-display text-2xl font-bold text-primary mb-6">Essential Banking Basics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Savings accounts */}
            <div className="interactive-card bg-white p-6 rounded-2xl border border-outline-variant/60 hover:border-secondary flex flex-col group">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors text-secondary">
                <span className="material-symbols-outlined text-2xl">savings</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-primary">Savings Accounts</h4>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed flex-grow">
                A safe place for your daily money. Earn interest while keeping cash ready for use anytime with instant liquidity.
              </p>
              <ul className="text-xs space-y-2 mb-6">
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Low minimum balance (from ₹500)</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Free Debit Card &amp; UPI access</span>
                </li>
              </ul>
            </div>

            {/* Fixed deposit */}
            <div className="interactive-card bg-white p-6 rounded-2xl border border-outline-variant/60 hover:border-secondary flex flex-col group">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors text-secondary">
                <span className="material-symbols-outlined text-2xl">lock_clock</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-primary">Fixed Deposits (FD)</h4>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed flex-grow">
                Lock your savings for a fixed time to earn much higher interest rates than standard savings accounts.
              </p>
              <ul className="text-xs space-y-2 mb-6">
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Guaranteed returns, 100% risk-free</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Premature withdrawal tools available</span>
                </li>
              </ul>
            </div>

            {/* Credit cards */}
            <div className="interactive-card bg-white p-6 rounded-2xl border border-outline-variant/60 hover:border-secondary flex flex-col group">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors text-secondary">
                <span className="material-symbols-outlined text-2xl">credit_card</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-primary">Credit Cards</h4>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed flex-grow">
                Buy now, pay later. Use them responsibly to build a strong credit score for future big loans.
              </p>
              <ul className="text-xs space-y-2 mb-6">
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Interest-free period up to 45 days</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Earn cashback and reward travel points</span>
                </li>
              </ul>
            </div>

            {/* Loans */}
            <div className="interactive-card bg-white p-6 rounded-2xl border border-outline-variant/60 hover:border-secondary flex flex-col group">
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors text-secondary">
                <span className="material-symbols-outlined text-2xl">real_estate_agent</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-primary">Banking Loans</h4>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed flex-grow">
                Borrow money for your dreams—be it education, a new home, or starting a small agricultural or business store.
              </p>
              <ul className="text-xs space-y-2 mb-6">
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Flexible EMIs based on your income</span>
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>Special low rates for student loans</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Age range eligibility checklist column */}
          <div className="space-y-6">
            <div className="bg-primary-container text-on-primary-container p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl pointer-events-none"></div>
              <h4 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary-container">description</span>
                {t('documentsRequired')}
              </h4>
              <div className="space-y-3 relative z-10">
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 hover:bg-white/20 transition-all cursor-default">
                  <p className="text-[9px] font-extrabold uppercase text-secondary-container mb-1 tracking-wider">Identity Proof</p>
                  <p className="text-sm font-semibold text-white">Aadhaar Card, PAN Card, Voter ID</p>
                </div>
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/10 hover:bg-white/20 transition-all cursor-default">
                  <p className="text-[9px] font-extrabold uppercase text-secondary-container mb-1 tracking-wider">Address Proof</p>
                  <p className="text-sm font-semibold text-white">Electricity Bill, Passport, Rent Agreement</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg mb-6 text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">person_pin_circle</span> Age Eligibility
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-on-surface-variant">Minors (with Parents)</span>
                  <span className="bg-surface-container-high px-3 py-1 rounded-full text-primary border border-outline-variant/30">10+ Years</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-on-surface-variant">Major (Independent)</span>
                  <span className="bg-primary-fixed px-3 py-1 rounded-full text-primary border border-outline-variant/30">18+ Years</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-on-surface-variant">Senior Citizens</span>
                  <span className="bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container border border-secondary/20">60+ Years</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Premium Learning Plans */}
      <section className="mb-16 animate-fade-up stagger-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Premium Learning Plans</h2>
            <p className="text-xs text-on-surface-variant mt-1">Unlock advanced stock market modules for just ₹10–₹50</p>
          </div>
          <NavButtons
            onPrev={() => plansCarouselRef.current?.previous(1)}
            onNext={() => plansCarouselRef.current?.next(1)}
          />
        </div>

        <div className="mb-8">
          <Carousel
            ref={plansCarouselRef}
            responsive={plansResponsive}
            infinite
            swipeable
            draggable
            keyBoardControl
            showDots={false}
            arrows={false}
            itemClass="px-3"
            containerClass="carousel-container"
          >
            {premiumPlansList.map((plan, i) => (
              <div key={i} className="interactive-card bg-white rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm flex flex-col hover:shadow-xl group h-full">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 shrink-0">
                  <img
                    alt={plan.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={plan.imgUrl}
                  />
                  <span className="absolute top-3 left-3 bg-secondary text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">Premium</span>
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg shadow border border-outline-variant/20">
                    <span className="text-secondary font-extrabold text-xs">{plan.price}</span>
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-primary group-hover:text-secondary transition-colors line-clamp-1">{plan.title}</h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed line-clamp-2">{plan.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>

        {/* Pricing Subscriptions cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="interactive-card bg-white p-8 rounded-3xl border border-outline-variant/60 shadow-sm hover:border-primary/40 group flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">rocket_launch</span>
                  </div>
                  <h4 className="font-bold text-primary text-base">Starter Pack</h4>
                </div>
                <div className="text-right font-display leading-none">
                  <span className="text-3xl font-extrabold text-primary">₹10</span>
                  <span className="text-[10px] block text-on-surface-variant mt-1">per lesson</span>
                </div>
              </div>
              <ul className="text-xs space-y-3 font-semibold text-on-surface-variant">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-lg">check</span>
                  <span>Foundations of Stock Market modules</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-lg">check</span>
                  <span>Direct DEMAT Account setup support</span>
                </li>
              </ul>
            </div>
            <button className="w-full mt-8 py-3.5 bg-surface-container-high text-primary rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm">
              Unlock Lessons
            </button>
          </div>

          <div className="interactive-card bg-primary p-8 rounded-3xl shadow-2xl relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-5 relative z-10">
              {/* Best Seller badge — inline, no overlap */}
              <span className="shimmer-badge inline-flex items-center bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider shadow-sm">
                Best Seller
              </span>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined">stars</span>
                  </div>
                  <h4 className="font-bold text-base">Pro Investor</h4>
                </div>
                <div className="text-right text-white font-display leading-none">
                  <span className="text-3xl font-extrabold">₹30</span>
                  <span className="text-[10px] block text-white/70 mt-1">per month</span>
                </div>
              </div>
              <ul className="text-xs space-y-3 font-semibold text-white/95">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span>Advanced Mutual Fund Secrets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span>24/7 Unlimited AI Support chatbot access</span>
                </li>
              </ul>
            </div>

            <button className="w-full mt-8 py-3.5 bg-secondary-container text-on-secondary-container rounded-xl text-xs font-bold hover:bg-white hover:text-primary transition-all cursor-pointer shadow-md relative z-10">
              Go Pro Now
            </button>
          </div>
        </div>
      </section>

      {/* 5. Phishing Safety Banner Card */}
      <section className="bg-error-container text-on-error-container rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-error/10 relative z-10 w-full">
        <div className="max-w-xl text-center md:text-left space-y-4">
          <span className="bg-error text-white px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest shadow-sm">
            Security Alert
          </span>
          <h3 className="font-display text-2xl font-bold">{t('phishingAlert')}</h3>
          <p className="text-sm text-on-error-container/80 leading-relaxed">
            {t('phishingDesc')}
          </p>
          <button
            onClick={() => setPhishingModal(true)}
            className="bg-white text-error px-8 py-3.5 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-error hover:text-white transition-all shadow-sm mx-auto md:mx-0 active:scale-95 cursor-pointer"
          >
            {t('securityGuide')} <span className="material-symbols-outlined text-lg">security</span>
          </button>
        </div>
        <div
          onClick={() => setPhishingModal(true)}
          className="w-16 h-16 hidden md:flex items-center justify-center bg-white/30 rounded-full relative group shrink-0 cursor-pointer"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20"></div>
          <span className="material-symbols-outlined text-6xl text-error group-hover:scale-110 transition-transform">
            verified_user
          </span>
        </div>
      </section>

    </main>
  );
}
