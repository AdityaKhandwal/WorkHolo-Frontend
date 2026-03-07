import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  Download, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  ChevronRight,
  Plus,
  Zap,
  Shield,
  Bell,
  Layout,
  Bug
} from 'lucide-react';

const SLACK_PURPLE = "#7C5CFF";
const HERO_BEIGE = "#f4ede4";
const TEXT_DARK = "#1d1c1d";
const LINK_BLUE = "#7C5CFF";


const Hero = () => {
  return (
    <section className="bg-[#f4ede4] pt-16 pb-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6">PRODUCT UPDATES</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            What's New in Dialer WebApp
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            Stay updated with our latest software improvements, bug fixes, and feature releases. We're constantly evolving to provide the best calling experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#7C5CFF] text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-[#7C5CFF] transition-all">VIEW LATEST</button>
            <button className="border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">SUBSCRIBE</button>
          </div>
        </div>
        <div className="relative h-[400px] md:h-[600px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full h-full"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[15%] right-[45%] bg-[#7C5CFF] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                New: Browser Notifications
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-[#7C5CFF]">
                  <Shield size={16} />
                </div>
                <span className="text-[14px] font-medium">Security Enhancement v2.4</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#7C5CFF] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                UI Improvements Live
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-[#7C5CFF]">
                  <Bug size={16} />
                </div>
                <span className="text-[14px] font-medium">12 Critical Bug Fixes</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureSection = ({ title, description, image, imageLeft = false, linkText, linkUrl }: any) => {
  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className={`${imageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
            <img src={image} alt={title} className="w-full h-auto" referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className={`${imageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          <h2 className="text-[32px] md:text-[44px] font-bold leading-[1.2] text-[#1d1c1d] mb-6">{title}</h2>
          <p className="text-[18px] text-[#1d1c1d] mb-8 leading-relaxed">{description}</p>
          {linkText && (
            <a href={linkUrl} className="text-[#7C5CFF] font-semibold flex items-center gap-2 hover:underline">
              {linkText} <ArrowRight size={18} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

const ThreeColumnSection = () => {
  const items = [
    {
      icon: <Bell className="text-[#7C5CFF]" size={32} />,
      title: "Browser Notifications",
      description: "Never miss an incoming call again. Our new real-time browser alerts keep you connected even when you're in another tab.",
      link: "Configure Alerts"
    },
    {
      icon: <Shield className="text-[#7C5CFF]" size={32} />,
      title: "Security Enhancements",
      description: "We've upgraded our encryption protocols and added advanced threat detection to keep your communication private and secure.",
      link: ""
    },
    {
      icon: <Layout className="text-[#7C5CFF]" size={32} />,
      title: "UI Improvements",
      description: "A cleaner, faster interface designed for maximum productivity. Experience smoother transitions and more intuitive call controls.",
      link: "Explore UI"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">Continuous Innovation for Better Calling</h2>
        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          Our team is dedicated to shipping high-quality updates every week. From performance tweaks to major feature rollouts, we're building the future of web-based communication.
        </p>
      </div>
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-3 gap-12">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="mb-6">{item.icon}</div>
            <h3 className="text-[20px] font-bold text-[#1d1c1d] mb-4">{item.title}</h3>
            <p className="text-[16px] text-[#1d1c1d] mb-6 leading-relaxed flex-grow">{item.description}</p>
            {item.link && (
              <a href="#" className="text-[#7C5CFF] font-semibold flex items-center gap-2 hover:underline">
                {item.link} <ArrowRight size={18} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

const BlogSection = () => {
  const cards = [
    {
      tag: "v2.5.0",
      title: "The Performance Update: 40% Faster Load Times",
      image: "https://picsum.photos/seed/dialer-v25/600/400",
      link: "READ CHANGELOG"
    },
    {
      tag: "v2.4.2",
      title: "Bug Fixes: Resolving Audio Latency Issues",
      image: "https://picsum.photos/seed/dialer-v24/600/400",
      link: "VIEW FIXES"
    },
    {
      tag: "v2.3.0",
      title: "New Feature: Multi-Device Syncing",
      image: "https://picsum.photos/seed/dialer-v23/600/400",
      link: "LEARN MORE"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Recent Release History</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-4 flex flex-col hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="mb-6 overflow-hidden">
                <img src={card.image} alt={card.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-[#7C5CFF] font-bold mb-2">{card.tag}</p>
              <h3 className="text-[24px] font-bold text-[#1d1c1d] mb-12 leading-tight flex-grow">{card.title}</h3>
              <div className="flex items-center justify-between text-[#7C5CFF] font-bold text-[14px] tracking-widest">
                <span>{card.link}</span>
                <ArrowRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    "How do I update to the latest version?",
    "Where can I see the full list of bug fixes?",
    "How do I enable browser notifications?",
    "Are security updates automatic?",
    "Can I revert to a previous version?"
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Frequently asked questions about updates</h2>
        <div className="border-t border-gray-200">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className="text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#7C5CFF] transition-colors">{faq}</span>
                <ChevronDown className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-[16px] text-gray-600 leading-relaxed">
                      Most updates are applied automatically when you refresh your browser. For major feature releases, you'll see a notification banner with a "Reload" button to apply the latest changes immediately.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="relative bg-[#7C5CFF] py-32 px-4 md:px-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[#7C5CFF] rounded-b-[50%] scale-x-150 -translate-y-[80%]"></div>
      
      <div className="relative z-10 max-w-[1440px] mx-auto text-center">
        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">Stay Ahead with the Latest Updates</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all">GET STARTED</button>
          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">LEARN MORE</button>
        </div>
      </div>
    </section>
  );
};


export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">
      
      <Hero />
      
      <FeatureSection 
        title="Real-time Browser Notifications"
        description="Stay on top of your communication with instant alerts. Our new notification system ensures you're notified of incoming calls and messages, even if Dialer is running in the background."
        image="https://picsum.photos/seed/dialer-notify/1200/800"
        imageLeft={true}
      />
      
      <FeatureSection 
        title="Hardened Security Infrastructure"
        description="We've implemented end-to-end encryption enhancements and improved our session management to ensure your business calls remain private and protected from unauthorized access."
        linkText="Read our Security Whitepaper"
        linkUrl="#"
        image="https://picsum.photos/seed/dialer-security/1200/800"
      />
      
      <FeatureSection 
        title="Refined User Interface v2.0"
        description="Experience a completely redesigned call interface. We've optimized the layout for faster access to dial pads, contact lists, and call history, reducing clicks and increasing efficiency."
        image="https://picsum.photos/seed/dialer-ui/1200/800"
        imageLeft={true}
      />
      
      <ThreeColumnSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    
    </div>
  );
}
