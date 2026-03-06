import React, { useEffect, useRef, useState } from "react";
import { ChevronRight, Sparkles, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface TabContent {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

const TABS: TabContent[] = [
  {
    id: "knowledge",
    label: "Knowledge",
    title: "One search to rule them all.",
    description:
      "AI-powered search puts your company's entire memory at your fingertips. Find anything from documents to past conversations in seconds.",
    image: "https://picsum.photos/seed/slack-knowledge/1200/900",
  },
  {
    id: "people",
    label: "People",
    title: "Bring CRM data to the conversation.",
    description:
      "Customer insights now live alongside conversations, so deals keep moving forward. Connect your favorite tools and see the full picture.",
    image: "https://picsum.photos/seed/slack-people/1200/900",
  },
  {
    id: "process",
    label: "Process",
    title: "Automate the routine stuff.",
    description:
      "Build workflows that handle the repetitive tasks, so your team can focus on the work that matters most. No coding required.",
    image: "https://picsum.photos/seed/slack-process/1200/900",
  },
];

const DURATION = 5000; // 5 seconds per tab

export default function VerticalImageAnim() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<number | null>(null);
  const startTime = useRef<number>(Date.now());

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [activeIndex]);

  const startTimer = () => {
    stopTimer();
    startTime.current = Date.now();
    setProgress(0);

    const updateProgress = () => {
      const elapsed = Date.now() - startTime.current;
      const newProgress = Math.min((elapsed / DURATION) * 100, 100);

      setProgress(newProgress);

      if (newProgress >= 100) {
        setActiveIndex((prev) => (prev + 1) % TABS.length);
      } else {
        progressInterval.current = requestAnimationFrame(updateProgress);
      }
    };

    progressInterval.current = requestAnimationFrame(updateProgress);
  };

  const stopTimer = () => {
    if (progressInterval.current) {
      cancelAnimationFrame(progressInterval.current);
    }
  };

  const handleTabClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div >
      <main className="max-w-7xl mx-auto px-6 mt-12 pb-24">
        {/* Content Section */}
        <div className="grid lg:grid-cols-12 gap-20 p-10 items-start">
          {/* Left Side: Vertical Feature List */}
          <div className="lg:col-span-5 space-y-10 relative">
            {TABS.map((tab, index) => {
              const isActive = activeIndex === index;
              return (
                <div
                  key={tab.id}
                  className={`relative pl-12 cursor-pointer group transition-all duration-700 ${
                    isActive ? "opacity-100" : "opacity-30 hover:opacity-50"
                  }`}
                  onClick={() => handleTabClick(index)}
                >
                  {/* Vertical Progress Bar Container */}
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#1D1C1D]/10 rounded-full overflow-hidden">
                    {isActive && (
                      <motion.div
                        className="w-full bg-[#4A154B] origin-top"
                        style={{ height: `${progress}%` }}
                      />
                    )}
                  </div>

                  <div className="space-y-4">
                    <h3
                      className={`text-3xl font-bold leading-tight transition-colors duration-500 ${isActive ? "text-[#4A154B]" : "text-[#1D1C1D]"}`}
                    >
                      {tab.title}
                    </h3>

                    <div
                      className={`overflow-hidden transition-all duration-700 ease-in-out ${isActive ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <p className="text-xl opacity-80 leading-relaxed">
                        {tab.description}
                      </p>
                      <button className="text-[#1264A3] font-bold hover:underline flex items-center gap-2 text-base mt-6 group/btn">
                        Learn about {tab.label}
                        <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Mockup Image */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border border-[#1D1C1D]/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={TABS[activeIndex].image}
                    alt={TABS[activeIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Floating Mockup Elements */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/40"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#4A154B] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[#4A154B]/20">
                        {TABS[activeIndex].label[0]}
                      </div>
                      <div className="flex-1">
                        <div className="h-3 w-32 bg-[#4A154B]/10 rounded-full mb-3" />
                        <div className="h-3 w-56 bg-[#1D1C1D]/5 rounded-full" />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-emerald-600" />
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stats */}
          </div>
        </div>
      </main>
    </div>
  );
}
