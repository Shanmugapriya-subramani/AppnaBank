"use client";

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  // Interactive mock savings goal state
  const [savingsPct, setSavingsPct] = useState(68);
  const [savingsAmt, setSavingsAmt] = useState(8500);
  const [toastVisible, setToastVisible] = useState(false);

  const handleBoostSavings = () => {
    if (savingsPct < 100) {
      setSavingsPct(100);
      setSavingsAmt(12500);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Toast Alert */}
      {toastVisible && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-secondary text-white px-6 py-3 rounded-full shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined">celebration</span>
          Goal Achieved! You boosted savings to 100%.
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface-container-low to-background py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center animate-fade-up">
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container font-semibold text-xs uppercase tracking-wider">
              Brand Mission
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight text-primary">
              Empowering the Underserved through <span className="text-secondary">AI &amp; Education</span>
            </h1>
            <p className="text-base text-on-surface-variant max-w-lg leading-relaxed">
              APPNA BANK is an AI-powered financial growth ecosystem that helps underserved Indians access credit, learn finance, save money through Gullak AI, and grow into confident investors.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-[0.98] cursor-pointer">
                Join the Mission
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -top-16 -right-16 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
            <div className="relative bg-white/70 backdrop-blur-md rounded-3xl p-4 shadow-2xl animate-float overflow-hidden border border-white/30">
              <img
                alt="Human connection in banking"
                className="rounded-2xl w-full h-[380px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGb20FgCuiAF2_B6VZj8NeiJyYStpRId0PLxp69pCMlxgaRS36H8s8izQsZKOFa37Q1j8N0mC0JWh5vpB12yMbPhxF3sMwC3akWSclFLEzSA4ST7gKFNmmlX_1Ve7xnhxrZP0OYWli1APBXhmodI6amhhNsARYiB7X6BsWNIYlDpAz-gZ5df0-CIVJti0JDfC75f--QAaog56glp0e5k1y_qzDey7zgMwcfhkiYQIU36Lt1NH2kq4k1ASZKHvHr070m2vmA4YEB18"
              />
              <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg border border-secondary/20 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <p className="text-xs text-secondary font-bold">Empowered 2.4M+ Indians</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Journey Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="order-2 lg:order-1 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-secondary/10 rounded-3xl rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
                <img
                  alt="Akash Bauri Appna Bank Founder"
                  className="relative rounded-3xl w-full max-w-sm h-[480px] object-cover shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-outline-variant/30"
                  src="https://lh3.googleusercontent.com/aida/ADBb0ugC6V4wzWsCGePXxBcaS1VVL4lcf8EaD71scFcu9-2XX-XOU8MD0c8RdoiktyZYM4WqRi98GCM8XoBQc8JYSXls7J0RSPAzszt-Ul6YRyMc0vcvW699cC-iRLB1MA99HVdjAyagalBip4kGdcmmEW4a6U-_UBfsPtUaCSXTlfup6PM_y2Qmye5Na68CKm_bk-_Hkryc4v8VhlEMfm7LBqcIG1QzYlLhUn6S76HyCHVyjFgPDEUOHnk9-0o"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <span className="inline-block px-4 py-1 rounded-lg bg-surface-container-low text-primary font-bold text-xs">
                FOUNDER'S VISION
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary leading-tight">
                Building with <span className="text-secondary">Empathy</span>
              </h2>
              <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
                <p>
                  Akash Bauri, the founder of Appna Bank, is a visionary leader specializing in Generative AI, RAG applications, and intelligent automation.
                </p>
                <p>
                  With deep experience building AI-powered systems at organizations like Invisible Technologies and Outlier, he is dedicated to creating innovative financial solutions that drive real-world impact and empower millions across India.
                </p>
              </div>
              <div className="pt-6 border-t border-outline-variant/30">
                <p className="text-xl font-bold text-primary">Akash Bauri</p>
                <p className="text-xs text-secondary font-bold tracking-widest uppercase">Founder, Appna Bank</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-surface-container-low/30">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold text-primary mb-2">The Heart of Appna</h2>
            <p className="text-sm text-on-surface-variant max-w-2xl mx-auto">
              A diverse team of experts united by a single goal: making financial freedom a reality for every Indian.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Member 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-outline-variant/20 interactive-card flex flex-col items-center">
              <div className="w-24 h-24 mb-4 rounded-full overflow-hidden bg-primary/5 flex items-center justify-center border border-outline-variant/40">
                <span className="material-symbols-outlined text-primary text-5xl">account_circle</span>
              </div>
              <h3 className="font-display text-lg font-bold text-primary mb-1">Getachew Getu Enyew</h3>
              <p className="text-xs text-secondary font-bold uppercase tracking-widest mb-4">Senior AI Engineer</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                "Senior AI Engineer and Full-Stack Developer focused on building intelligent financial ecosystems and agentic workflows for scalable impact."
              </p>
            </div>
            {/* Member 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-outline-variant/20 interactive-card flex flex-col items-center">
              <div className="w-24 h-24 mb-4 rounded-full overflow-hidden bg-primary/5 flex items-center justify-center border border-outline-variant/40">
                <span className="material-symbols-outlined text-primary text-5xl">person</span>
              </div>
              <h3 className="font-display text-lg font-bold text-primary mb-1">Shanmugapriya Subramani</h3>
              <p className="text-xs text-secondary font-bold uppercase tracking-widest mb-4">Frontend Developer</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                "Frontend Developer specializing in building responsive and user-friendly web applications. Skilled in React, Next.js, and Tailwind."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gullak AI Section */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-xl">
              <span className="text-secondary font-bold text-xs tracking-widest uppercase">Intelligent Wealth</span>
              <h2 className="font-display text-3xl font-bold text-primary mt-2">Meet Gullak AI</h2>
              <p className="text-sm text-on-surface-variant mt-2">
                Every Indian should be able to save small amounts regularly and build a secure financial future, regardless of income level.
              </p>
            </div>
            <div className="bg-secondary-container/30 border border-secondary/20 px-5 py-2.5 rounded-xl flex items-center gap-3 animate-pulse">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_fire_department
              </span>
              <span className="text-xs font-bold text-on-secondary-container uppercase">7-Day Streak Active!</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Gullak Piggy Visual */}
            <div className="lg:col-span-7 bg-surface-container-low/40 p-8 rounded-3xl border border-outline-variant/30 flex flex-col items-center justify-center relative overflow-hidden group interactive-card min-h-[360px]">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img
                alt="Digital Gullak AI Illustration"
                className="w-full max-w-xs h-auto animate-float z-10"
                src="https://lh3.googleusercontent.com/aida/ADBb0uiK4PdAvJPhT35gcS0WhpicJfdPBmN5iXJTPNZbx0c4_1B2rhj-i1EuDriVQQxE-vtai-vMQX7_1KZ4_zYGM87EIkKEF_Bfsk_wSdGjIdSSSReeMrHqjH3o3lMh2kVkHQjvHCgPmMf2oE0cdRXRkgwv4U3uf6UPvW2D1KphbCHRPuXXLSjm3D5zRtFCwfGZhXsH9jZdSKDDeGNVrP6B267RzytCZFC89rjqXY929iGI2qniOvmfyExqzKU"
              />
              <div className="mt-6 text-center z-10 space-y-1">
                <p className="text-xs text-on-surface-variant font-medium">Auto-Savings Balance</p>
                <span className="font-display text-4xl font-extrabold text-primary">₹4,250.00</span>
              </div>
            </div>

            {/* Goal Progress Tracker */}
            <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-outline-variant/30 interactive-card flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-display text-xl font-bold text-primary">Goal: New Bicycle</h4>
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-2xl">directions_bike</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="h-4 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className="h-full bg-secondary rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${savingsPct}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-on-surface-variant">₹{savingsAmt} / ₹12,500</span>
                    <span className="text-secondary">{savingsPct}% Complete</span>
                  </div>
                  <div className="bg-secondary/5 p-4 rounded-xl border border-secondary/10">
                    <p className="text-xs text-secondary font-bold italic leading-relaxed">
                      "Save ₹45 every day for 90 days to reach your goal by Diwali!"
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleBoostSavings}
                className="w-full py-4 mt-8 rounded-xl bg-secondary-container text-on-secondary-container font-bold hover:bg-secondary hover:text-white transition-all active:scale-[0.98] cursor-pointer"
              >
                Boost Savings
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Prosperity Roadmap Section */}
      <section className="py-16 lg:py-24 bg-surface-container-low/20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">Growth Cycle</span>
            <h2 className="font-display text-3xl font-bold text-primary mt-2">The Path to Prosperity</h2>
            <p className="text-sm text-on-surface-variant mt-2">Your journey from first deposit to lasting wealth</p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-outline-variant/30 -translate-y-1/2 hidden lg:block"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
              {[
                { step: "1. Earn", desc: "Digital income tracking", icon: "payments" },
                { step: "2. Save", desc: "Auto Gullak AI", icon: "savings", highlight: true },
                { step: "3. Build Credit", desc: "Unlock microloans", icon: "credit_score" },
                { step: "4. Invest", desc: "Grow your wealth", icon: "show_chart" },
                { step: "5. Grow Wealth", desc: "Financial freedom", icon: "auto_awesome" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center group text-center">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 z-10 transition-all duration-300 shadow-sm ${item.highlight
                      ? 'bg-secondary-container text-on-secondary-container group-hover:bg-secondary group-hover:text-white animate-pulse'
                      : 'bg-white border border-outline-variant/30 text-primary group-hover:bg-primary group-hover:text-white group-hover:-translate-y-1.5'
                    }`}>
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <h5 className="font-display text-sm font-bold text-primary uppercase">{item.step}</h5>
                  <p className="text-xs text-on-surface-variant mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Goals Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Microloans", desc: "Instant credit for small businesses and emergencies with minimal paperwork.", icon: "account_balance" },
              { title: "Banking Vans", desc: "We drive to your location so you never miss a day of work to visit a branch.", icon: "rv_hookup" },
              { title: "AI Credit", desc: "Credit scoring based on your character and actual financial potential via AI.", icon: "psychology" },
              { title: "Education", desc: "Master your money with our free vernacular modules designed for everyone.", icon: "school" }
            ].map((f, idx) => (
              <div key={idx} className="bg-surface-container-low/40 p-8 rounded-3xl border border-outline-variant/20 interactive-card">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">{f.icon}</span>
                </div>
                <h6 className="font-display text-lg font-bold text-primary mb-2">{f.title}</h6>
                <p className="text-sm text-on-surface-variant leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
