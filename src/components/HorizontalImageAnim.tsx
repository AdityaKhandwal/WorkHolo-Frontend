import { useEffect, useState } from "react";

const SLIDE_DURATION = 4000; // 3 seconds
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

export default function AnimatedCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Progress animation controller
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % options.length);
      setProgress(0);
    }, SLIDE_DURATION);

    return () => clearInterval(slideInterval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : prev));
    }, SLIDE_DURATION / 100);

    return () => clearInterval(progressInterval);
  }, []);

  // When user clicks option
  const handleClick = (index: number) => {
    setActiveIndex(index);
    setProgress(0); // restart loading bar
  };

  return (
    <div className="flex h-screen bg-[#EFEFEF] items-center justify-center gap-10 p-10">
      {/* LEFT CARD */}
      <div className="bg-white w-[500px] h-[480px] rounded-2xl shadow-lg overflow-hidden">
        {/* TOP LOADING BAR */}
        <div className="h-1 w-full bg-gray-200">
          <div
            className="h-full bg-[#7C5CFF]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* INNER CONTENT */}
        <div className="p-8 space-y-8">
          <h2 className="text-xl font-semibold mb-6">
            Organise your day with WorkHolo
          </h2>

          {options.map((option, index) => (
            <a
              key={option.id}
              href={`#${option.id}`}
              onClick={(e) => {
                handleClick(index);
              }}
              className={`block p-3 rounded-lg transition-all duration-500
                ${
                  index === activeIndex
                    ? "bg-[#7C5CFF] text-white font-semibold scale-105"
                    : "bg-gray-100 hover:bg-purple-100"
                }`}
            >
              {option.title}
            </a>
          ))}
        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="bg-white w-[600px] h-[480px] rounded-2xl shadow-2xl overflow-hidden relative">
        <div
          className="absolute top-0 left-0 w-full flex flex-col transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateY(-${activeIndex * SLIDE_HEIGHT}px)`,
          }}
        >
          {options.map((option) => (
            <div key={option.id} className="h-[480px] w-full flex-shrink-0">
              <img
                src={option.image}
                alt={option.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
