import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const SLIDE_DURATION = 4000;
const SLIDE_HEIGHT = 480;

const options = [
  {
    id: "meeting",
    title: "Create your own Meeting",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
  },
  {
    id: "answers",
    title: "Chat with your Friend",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
  },
  {
    id: "keep-login",
    title: "Keep Login into WorkHolo",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200",
  },
  {
    id: "get-support",
    title: "Contact Support team of WorkHolo",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
  },
  {
    id: "create-channels",
    title: "Get Ready with Team members",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
  },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const slideContainerRef = useRef<HTMLDivElement>(null);

  // Progress animation controller
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % options.length);
      setProgress(0);
    }, SLIDE_DURATION);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / (SLIDE_DURATION / 10));
      });
    }, 10);

    return () => {
      clearInterval(slideInterval);
      clearInterval(progressInterval);
    };
  }, [activeIndex]); // Reset when activeIndex changes manually

  // When user clicks option
  const handleClick = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center p-4 md:p-10">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl gap-6 lg:gap-10 items-stretch">
        
        {/* LEFT CARD: Controls */}
        <div className="bg-white w-full lg:w-[450px] rounded-3xl shadow-xl overflow-hidden flex flex-col border border-black/5">
          {/* TOP LOADING BAR */}
          <div className="h-1.5 w-full bg-gray-100">
            <motion.div
              className="h-full bg-[#7C5CFF]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>

          {/* INNER CONTENT */}
          <div className="p-6 md:p-10 flex-1 flex flex-col">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 tracking-tight">
              Organise your day with WorkHolo
            </h2>

            <div className="space-y-3 md:space-y-4">
              {options.map((option, index) => (
                <button
                  key={option.id}
                  onClick={() => handleClick(index)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 group relative overflow-hidden
                    ${
                      index === activeIndex
                        ? "bg-[#7C5CFF] text-white shadow-lg shadow-purple-200 scale-[1.02]"
                        : "bg-gray-50 text-gray-600 hover:bg-purple-50 hover:text-[#7C5CFF]"
                    }`}
                >
                  <span className="relative z-10 font-medium md:text-lg">
                    {option.title}
                  </span>
                  {index === activeIndex && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-[#7C5CFF]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              ))}
            </div>
            
            <div className="mt-auto pt-8 text-sm text-gray-400 font-medium uppercase tracking-widest">
              WorkHolo © 2024
            </div>
          </div>
        </div>

        {/* RIGHT CARD: Visual Showcase */}
        <div className="bg-white w-full lg:flex-1 h-[300px] sm:h-[400px] lg:h-[600px] rounded-3xl shadow-2xl overflow-hidden relative border border-black/5">
          <div
            className="absolute top-0 left-0 w-full h-full transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1)"
            style={{
              transform: `translateY(-${activeIndex * 100}%)`,
            }}
          >
            {options.map((option) => (
              <div key={option.id} className="h-full w-full flex-shrink-0 relative">
                <img
                  src={option.image}
                  alt={option.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Gradient Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
                <div className="absolute bottom-6 left-6 text-white lg:hidden">
                   <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Feature</p>
                   <h3 className="text-xl font-bold">{option.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          {/* Floating Badge (Desktop Only) */}
          <div className="hidden lg:block absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/20">
            <span className="text-[#7C5CFF] font-bold text-sm">Live Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
}
