"use client";

import React, { useState, useRef } from "react";
import { useLanguage } from '../context/LanguageContext';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const videoResponsive = {
  desktop: {
    breakpoint: { max: 4000, min: 1280 },
    items: 5,
  },
  laptop: {
    breakpoint: { max: 1280, min: 1024 },
    items: 4,
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 3,
  },
  mobile: {
    breakpoint: { max: 768, min: 0 },
    items: 2,
  },
};

export default function LearnPage() {
  const { t } = useLanguage();

  const carouselRef = useRef<any>(null);

  // Interactive Local State
  const [activeCategory, setActiveCategory] = useState('All');
  const [xpPoints, setXpPoints] = useState(1240);
  const [lessonProgress, setLessonProgress] = useState(65);
  const [lessonLabel, setLessonLabel] = useState('Resume Lesson');

  const categories = ["All", "Stocks", "Savings", "SIP", "Investment", "Mutual Funds"];

  const videoBites = [
    {
      title: "Stock Market Basics for Beginners",
      views: "12.4k Views",
      duration: "1:24",
      category: "Stocks",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPtXZdcu9iG0mgH5QCnMIL0528P2jAPLNFj8C2Hb7yH0bREu5Q-E-IA86eX40WUm4L919W9SUCH3zX0Rstn_e7D_yGpGNze9hP96Ta5pY5fcfhRgm59eCpo34hwnLbn8TYjJPIsYn7B_Qvoh_QtB8Mw-LK3IROvkcHdhc13W47iZesypRGBfNixr_43iEdGx9Kfe__1xUo3nMXG5k6SgL_RxBakYPjXO1UC5xACXs9mP6hqpjOCMXSjKlLPhNRYfpbEnwAxQpwqDfe"
    },
    {
      title: "The Power of SIP: Start with ₹500",
      views: "8.9k Views",
      duration: "2:05",
      category: "SIP",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzQXQnklctj6jkCo3EAj2KL5VI9L_hnzJNNQ8wkXT75FCNDh4u4Y0E02KQ_wNeBV__GPYexp5NJ2j1_FUcZhwlMZI_EYNOTyuCHUAwwuQhMkhlSik1bZBorA62DW1LmdN2r-o1tkZhAfdBL1BKFzNWuh0mfKIAy91-sBQVOR5IFeHePnnzlpYhr1Hq2v-yIUbQgVekkn99z_-YVH6UkJ_1XKv1oF3u4Yzbg9mnj4W26PaNLpKxSh0_uUViUXBs9zFC2dlC01vjqHts"
    },
    {
      title: "5 Habits of Successful Investors",
      views: "25k Views",
      duration: "1:45",
      category: "Investment",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCX2QrEG3tyFvxhR0_ffJmCJkaxokVYfkVVIVkkYB9TC8D9AwIZld8SKTyRDgVbiI_B7VPK_vpJzltl3Tm9ytd_BBjGsAH4i2SH77y5YBxlygXxWikxloyOMf1MEkdzZVon1euuNSH4trHVBPnJ4WIxyawNqYpWNFZSx0IX7y8FtuHG1liWieWnCWCqR3zP7ExM7sMObWtQ9SUCI_FBxckGmm7w5zcY_7zaxgovF1sYMPKB_bckaY6s-qP9v2Do4VptI6rc6E2tibzb"
    },
    {
      title: "Why Term Insurance is a Must",
      views: "4.2k Views",
      duration: "1:10",
      category: "Savings",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHpfppwdjjle5aqjXKQwj0taazlvU88C13Tf5dURq8s7Avi_gX5V_QGl9HKznGiCEA9nf78QIcvc39R_uxub9bu4uHYQasksGUMaZ6AoiuBJtyhsnXRU9AKLEhND1EnW57cgZv7IwLJ3wQCbU-Fqw7PEIbZogBzPbPxuc_vNNVXAD5qFBaWIVsFE8WOUsFoWS0-XMUMbwjNKrmLgOm7j14uOlky956uGX_X1iw122ZXHy9Fu7qb4ttwQJKKTZWOW54kIKZM18-Dtd2"
    },
    {
      title: "The 50/30/20 Rule Simplified",
      views: "18k Views",
      duration: "2:30",
      category: "Mutual Funds",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqbFuA9E-DKCum5XfNj96oeaJnREyuQw9yXn96rqeYAadAWf6IKvLjp5tvYvvsPkbdUFBa_hu9EUzLTQSdhzseGd9NACbjt5BdRKLhRXhQOjFsHEWeMCNhj0Q5DRe7qVJ-ujCSRiT3AJs0_l4X9QS-EeagLc70ddeHO6C5yFMhZ9N1wLNELdjVORwPzV94_MxUPg_tixaURMGOc3SYn1UubTsS-XOs-gYmhe9vzpk0aAC4YKnebq2hIa2ZKH9Mn4Wpq7WrYSbTQI_H"
    }
  ];

  const filteredBites = activeCategory === 'All'
    ? videoBites
    : videoBites.filter(b => b.category.toLowerCase() === activeCategory.toLowerCase());

  const handleResumeLesson = () => {
    if (lessonProgress < 100) {
      setLessonProgress(100);
      setXpPoints(prev => prev + 250);
      setLessonLabel('Lesson Complete! (+250 XP)');
    }
  };

  return (
    <main className="min-h-screen pb-16 pt-6">
      <div className="max-w-[1200px] mx-auto px-6 space-y-10">

        {/* Welcome gamified score panel */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-6 animate-fade-up">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-1">Namaste, Rahul!</h2>
              <p className="text-sm text-on-surface-variant">Ready to grow your wealth today?</p>
            </div>

            {/* XP Points Indicators */}
            <div className="flex gap-4 w-full md:w-auto">
              <div className="flex-1 md:flex-none bg-secondary-container/20 border border-secondary/20 p-4 rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                    local_fire_department
                  </span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-on-surface-variant leading-none">Daily Streak</p>
                  <p className="text-lg font-bold text-secondary mt-1">5 Days</p>
                </div>
              </div>

              <div className="flex-1 md:flex-none bg-primary/5 border border-primary/10 p-4 rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                    military_tech
                  </span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-on-surface-variant leading-none">XP Points</p>
                  <p className="text-lg font-bold text-primary mt-1">{xpPoints}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core active lesson billboard banner */}
          <div className="relative overflow-hidden rounded-3xl shadow-xl bg-primary border border-outline-variant/30 group animate-fade-up">
            <div className="aspect-[21/9] w-full min-h-[220px] relative">
              <img
                alt="Continue Learning Banner background image"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 opacity-40"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo-GZiwVusggnJVjnMfxc9OTs6bO8znbCziAEGp3ikr_aVdIJdzGUOvMrFrzcoWGrs5hIJsU6-bA86SEe3oFIjJ92DpLfNzRBbWak9M5en60MpqXd7mNFBLRzRCc7dL0Y96k8wozRHYpYDzmgOHxRUg1Xv4tgx64ihCwieT3Cb7-ql3XqsIRX_F5TqFIcUrVXhSKlHNOB4p3YHjTLnO2yW6sDE-H1qnHpvrjtbxKL7v4VI3ioDp6dRFAu7PidoZL0Z2OaSKLYcD_0t"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="bg-secondary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Continue Learning
                      </span>
                      <span className="text-xs text-white/80">• 12 mins remaining</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">
                      Mastering Mutual Funds: SIP vs Lumpsum
                    </h3>
                    <div className="max-w-md space-y-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progress: {lessonProgress}%</span>
                        <span>{lessonProgress === 100 ? '3/3 Lessons' : '2/3 Lessons'}</span>
                      </div>
                      <div className="h-2.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                        <div
                          className="h-full bg-secondary-container progress-glow transition-all duration-1000"
                          style={{ width: `${lessonProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleResumeLesson}
                    className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-secondary active:scale-95 transition-all shadow-lg text-sm shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      play_arrow
                    </span>
                    <span>{lessonLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Bites Feed Reels Area */}
        <section className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-outline-variant/10 pb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-display font-bold text-primary">
                Financial Bites
              </h2>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => carouselRef.current?.previous()}
                  className="w-10 h-10 cursor-pointer rounded-full border border-outline-variant bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                >
                  <span className="material-symbols-outlined">
                    arrow_back
                  </span>
                </button>

                <button
                  onClick={() => carouselRef.current?.next()}
                  className="w-10 h-10 cursor-pointer rounded-full bg-primary text-white flex items-center justify-center hover:scale-105 transition-all"
                >
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Reels Vertical Video Display Cards */}
          <div className="overflow-hidden">
            <Carousel
              ref={carouselRef}
              responsive={videoResponsive}
              infinite
              swipeable
              draggable
              keyBoardControl
              arrows={false}
              showDots={false}
              partialVisible={false}
              itemClass="px-2"
              containerClass="video-carousel"
            >
              {filteredBites.map((bite, index) => (
                <div
                  key={index}
                  className="group px-1 cursor-pointer min-w-0"
                >
                  <div className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-md border border-outline-variant/30 bg-black">
                    <img
                      src={bite.img}
                      alt={bite.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 text-white text-[10px] font-bold">
                      <span className="material-symbols-outlined text-xs">
                        timer
                      </span>
                      <span>{bite.duration}</span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                        <span className="material-symbols-outlined text-3xl">
                          play_arrow
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-white font-bold text-xs mb-2 line-clamp-2 leading-snug">
                        {bite.title}
                      </h4>

                      <div className="flex items-center text-white/70 text-[10px] font-medium gap-1">
                        <span className="material-symbols-outlined text-[14px]">
                          visibility
                        </span>
                        <span>{bite.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>

        </section>

      </div>
    </main>
  );
}
