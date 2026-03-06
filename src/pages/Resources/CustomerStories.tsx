import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ChevronDown, 
  Check, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  Globe,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-[#7C5CFF] rounded-lg flex items-center justify-center">
      <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
    </div>
    <span className="text-2xl font-black tracking-tighter">WorkHolo</span>
  </div>
);


const Hero = () => {
  return (
    <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <div className="space-y-8 max-w-4xl mx-auto">
        <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] tracking-tight">
          Customer Stories
        </h1>
        <p className="text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          This page shows real use cases of WorkHolo and how teams transform their communication.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <button className="px-10 py-4 text-sm font-bold text-white bg-[#7C5CFF] rounded-md hover:opacity-90 transition-opacity uppercase tracking-widest">
            Read Success Stories
          </button>
          <button className="px-10 py-4 text-sm font-bold text-black border-2 border-black rounded-md hover:bg-gray-50 transition-colors uppercase tracking-widest">
            Watch Demos
          </button>
        </div>
      </div>
    </section>
  );
};

const FeatureSection = ({ 
  label, 
  title, 
  description, 
  imageSide = 'left',
  mockup
}: { 
  label: string; 
  title: string; 
  description: string; 
  imageSide?: 'left' | 'right';
  mockup: React.ReactNode;
}) => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className={`grid lg:grid-cols-2 gap-16 items-center ${imageSide === 'right' ? '' : 'lg:flex-row-reverse'}`}>
        <div className={`${imageSide === 'right' ? 'order-1' : 'order-2'}`}>
          <div className="space-y-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#7C5CFF]">{label}</p>
            <h2 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight">
              {title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        <div className={`${imageSide === 'right' ? 'order-2' : 'order-1'}`}>
          {mockup}
        </div>
      </div>
    </section>
  );
};

const StoryCard = () => (
  <div className="bg-[#f4ede4] rounded-3xl p-8 lg:p-12 shadow-inner">
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="p-8 border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm font-bold text-[#7C5CFF]"># retail-success</div>
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded bg-gray-100"></div>
            <div className="w-6 h-6 rounded bg-gray-100"></div>
          </div>
        </div>
        <h3 className="text-3xl font-black mb-4">Retail Sales Team Improved Communication</h3>
        <p className="text-gray-500">How a leading retail team transformed their coordination and tracking with WorkHolo.</p>
      </div>
      <div className="p-8 space-y-8">
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-red-500 mb-4">Problems:</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm font-bold">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Difficult team coordination
            </li>
            <li className="flex items-center gap-3 text-sm font-bold">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              No centralized communication
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#7C5CFF] mb-4">Solution:</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm font-bold">
              <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                <Check size={12} strokeWidth={3} />
              </div>
              Created organization in WorkHolo
            </li>
            <li className="flex items-center gap-3 text-sm font-bold">
              <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                <Check size={12} strokeWidth={3} />
              </div>
              Created teams and channels
            </li>
            <li className="flex items-center gap-3 text-sm font-bold">
              <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                <Check size={12} strokeWidth={3} />
              </div>
              Used direct messaging for quick coordination
            </li>
          </ul>
        </div>
        <div className="pt-6 border-t border-gray-100">
          <h4 className="text-xs font-black uppercase tracking-widest text-green-600 mb-4">Result:</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl font-black text-green-700">Faster</div>
              <div className="text-[10px] font-bold uppercase text-green-600">Communication</div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl font-black text-green-700">Better</div>
              <div className="text-[10px] font-bold uppercase text-green-600">Task Tracking</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "How can WorkHolo help my team?", a: "WorkHolo centralizes all your communication, making it easier to coordinate tasks, share updates, and keep everyone on the same page." },
    { q: "Is it suitable for large organizations?", a: "Yes, WorkHolo is designed to scale from small teams to large enterprises with complex organizational structures." },
    { q: "Can I track task progress?", a: "Absolutely. With our integrated channels and direct messaging, tracking tasks and project milestones is seamless." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-16 tracking-tight">Common Questions</h2>
      <div className="text-left divide-y divide-gray-100">
        {faqs.map((faq, i) => (
          <div key={i} className="py-6">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between text-xl font-black group"
            >
              <span className="group-hover:text-[#7C5CFF] transition-colors">{faq.q}</span>
              <ChevronDown 
                className={`transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} 
                size={24} 
              />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- Main App ---

export default function CustomerService() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
      <main>
        <Hero />
        
        {/* Main Story Section */}
        <FeatureSection 
          label="Example Story"
          title="Retail Sales Team Success"
          description="See how a retail sales team used WorkHolo to overcome coordination challenges and achieve record-breaking communication speeds."
          imageSide="left"
          mockup={<StoryCard />}
        />
        
        {/* Problems Detail */}
        <FeatureSection 
          label="The Challenge"
          title="Fragmented Coordination"
          description="Difficult team coordination and no centralized communication led to missed opportunities and slow response times. Teams were working in silos without a unified view of their goals."
          imageSide="right"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-black">!</div>
                  <div className="text-sm font-bold text-red-700">Difficult team coordination</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-black">!</div>
                  <div className="text-sm font-bold text-red-700">No centralized communication</div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Solution Detail */}
        <FeatureSection 
          label="The Solution"
          title="Centralized Organization"
          description="By creating a dedicated organization in WorkHolo, the team established clear teams and channels. Direct messaging became the backbone of their quick coordination efforts."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white font-bold text-xs">1</div>
                  <span className="text-sm font-bold">Created organization</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white font-bold text-xs">2</div>
                  <span className="text-sm font-bold">Set up teams & channels</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white font-bold text-xs">3</div>
                  <span className="text-sm font-bold">Enabled direct messaging</span>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Result Detail */}
        <FeatureSection 
          label="The Result"
          title="Measured Success"
          description="The transition resulted in significantly faster internal communication and better task tracking, allowing the team to focus on what matters most: their customers."
          imageSide="right"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
                  <div className="text-4xl font-black text-[#7C5CFF] mb-2">2x</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Faster Comms</div>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
                  <div className="text-4xl font-black text-[#7C5CFF] mb-2">100%</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Task Visibility</div>
                </div>
              </div>
            </div>
          }
        />
        
        <FAQ />
      </main>
    </div>
  );
}
