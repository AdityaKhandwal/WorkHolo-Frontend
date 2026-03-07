import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ChevronDown, 
  Search, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Mic, 
  Video, 
  Monitor,
  Play,
  X,
  Plus,
  Download,
  Check,
  Zap,
  Shield,
  Settings,
  Palette,
  Type,
  Layout,
  FileText,
  Image as ImageIcon
} from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-[22px] font-bold text-[#1d1d1d] group-hover:text-brand transition-colors">
          {question}
        </span>
        <ChevronDown 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={24} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-[18px] text-gray-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function BrandCentre() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="pt-16 pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[14px] font-bold tracking-widest uppercase mb-6 block text-brand">BRAND CENTRE</span>
            <h1 className="text-[54px] md:text-[64px] font-extrabold leading-[1.1] mb-8 tracking-tight">
              Build with the WorkHolo identity
            </h1>
            <p className="text-[20px] text-gray-600 mb-10 leading-relaxed max-w-[500px]">
             Resources for consistent use of WorkHolo branding across partners, marketing materials, and internal teams.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-brand text-white rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-brand-hover transition-all flex items-center gap-2">
                <Download size={18} /> Download Kit
              </button>
              <button className="px-8 py-4 border-2 border-brand text-brand rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-gray-50 transition-all">
                Guidelines
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/workholo-brand/800/600" 
              alt="WorkHolo Branding Illustration" 
              className="w-full h-auto rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            {/* Mock Illustration Elements */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center text-white">
                  <Palette size={24} />
                </div>
                <div>
                  <p className="font-bold">Brand Assets</p>
                  <p className="text-sm text-gray-500">Logos • Colors • Icons</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature 1: Visual Identity */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="bg-brand/20 rounded-3xl aspect-square flex items-center justify-center p-12 relative overflow-hidden">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-[400px] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-white">
                    <Zap size={20} />
                  </div>
                  <span className="text-brand font-bold">WorkHolo Identity</span>
                </div>
                <button className="bg-brand text-white px-4 py-2 rounded-lg font-bold text-sm">SVG</button>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-brand/30 rounded-md" />
                ))}
              </div>
              <div className="h-2 bg-brand/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Visual Identity & Assets
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Access our core brand elements including high-resolution logos, our signature color palette (#7C5CFF), typography guidelines, and custom-designed icons.
          </p>
          <div className="mt-8 flex gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-brand rounded-full" />
              <span className="text-xs font-bold">#7C5CFF</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-black rounded-full" />
              <span className="text-xs font-bold">#000000</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gray-200 rounded-full" />
              <span className="text-xs font-bold">#E5E7EB</span>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Feature 2: UI Assets */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              WebApp UI Screenshots
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed mb-10">
             Showcase the WorkHolo experience with high-fidelity screenshots of our WebApp UI. Includes views of team collaboration, channel organization, and real-time dashboards.
            </p>
            <div className="border-t-2 border-brand pt-8">
              <div className="text-[72px] font-extrabold text-brand leading-none mb-2">4K</div>
              <p className="text-[18px] font-bold">Ultra-high resolution assets for marketing and presentations</p>
              <p className="text-[12px] text-gray-400 mt-6">
                * All UI assets are updated monthly to reflect the latest product features and design system.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 border-[12px] border-brand rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/workholo-ui/800/600" 
              alt="WorkHolo UI Dashboard" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Documentation */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="border-[12px] border-brand rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-white p-6">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-bold text-lg">WorkHolo Presentation Template</span>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Layout size={16} /> <FileText size={16} /> <ImageIcon size={16} />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-white">
                  <FileText size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold">Brand_Guidelines_v2.pdf</span>
                    <span className="text-xs text-gray-400">12.4 MB</span>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white cursor-pointer">
                      <Download size={20} />
                    </div>
                    <div className="flex-1 h-1 bg-gray-300 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-full bg-brand rounded-full" />
                    </div>
                    <span className="text-sm font-bold">100%</span>
                  </div>
                  <p className="mt-4 text-sm text-gray-600">
                    Integration documentation ready. <span className="text-brand font-bold cursor-pointer">View Online</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Integration & Documentation
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Learn how to properly integrate WorkHolo features into your presentations or marketing materials. Our documentation ensures a seamless and consistent brand experience.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-32">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div>
            <blockquote className="text-[32px] md:text-[38px] font-light italic leading-tight mb-12 text-[#1d1d1d]">
             ‘Consistency is the foundation of trust. The WorkHolo Brand Centre provides our partners with everything they need to represent our vision accurately and beautifully.’
            </blockquote>
            <div className="mb-8">
              <div className="h-12 w-auto mb-6 flex items-center gap-2">
                <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white">
                  <Zap size={24} />
                </div>
                <span className="text-2xl font-bold tracking-tighter">WorkHolo</span>
              </div>
              <p className="font-bold text-[18px]">Creative Director</p>
              <p className="text-gray-600">Brand & Marketing Strategy</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-brand/10 rounded-full aspect-square w-full max-w-[500px] mx-auto flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Shield size={200} className="text-brand opacity-80" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-8">
          <h2 className="text-[44px] font-extrabold text-center mb-16 tracking-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-0">
            <FAQItem 
              question="Where can I find the official WorkHolo logo?"
              answer="The official logo is available in the 'Visual Identity' section in various formats including SVG, PNG, and EPS for both light and dark backgrounds."
            />
            <FAQItem 
              question="What is the primary brand color?"
              answer="Our primary brand color is WorkHolo Purple (#7C5CFF). It should be used for primary actions, accents, and key brand elements." 
            />
            <FAQItem 
              question="Can I use screenshots of the app in my marketing?"
              answer="Yes, we provide a curated set of high-resolution screenshots in the 'UI Assets' section that are approved for marketing and press use."
            />
            <FAQItem 
              question="How do I request a custom brand asset?"
              answer="If you need a specific asset not found here, please contact our brand team at brand@workholo.com for assistance."
            />
          </div>
        </div>
      </section>
      
    </div>
  );
}
