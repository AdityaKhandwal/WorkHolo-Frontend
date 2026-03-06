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
  Plus
} from 'lucide-react';

const SLACK_PURPLE = "#7C5CFF";
const HERO_BEIGE = "#f4ede4";
const TEXT_DARK = "#1d1c1d";
const LINK_BLUE = "#1264a3";


const Hero = () => {
  return (
    <section className="bg-[#f4ede4] pt-16 pb-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6">TEAM COLLABORATION</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            Organize team collaboration with Admin
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            Admin can create channels, assign members to specific channels, and structure teams effectively for better collaboration and organized work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#7C5CFF] text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-[#7C5CFF] transition-all">GET STARTED</button>
            <button className="border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">TALK TO SALES</button>
          </div>
        </div>
        <div className="relative h-[400px] md:h-[600px]">
          {/* Mockup of the floating elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full h-full"
            >
              {/* Main character 1 */}
              <div className="absolute top-[10%] right-[10%] w-[280px] h-[280px] rounded-full bg-[#36c5f0] overflow-hidden border-8 border-white">
                <img src="https://picsum.photos/seed/slack-user-1/400/400" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              {/* Main character 2 */}
              <div className="absolute bottom-[5%] right-[0%] w-[200px] h-[200px] rounded-full bg-[#e01e5a] overflow-hidden border-8 border-white">
                <img src="https://picsum.photos/seed/slack-user-2/400/400" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              
              {/* Floating bubbles */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[15%] right-[45%] bg-[#36c5f0] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Organize your team efficiently
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">C</div>
                <span className="text-[14px] font-medium">Channel created by Admin</span>
              </motion.div>

              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-[45%] right-[48%] bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-2"
              >
                <span className="text-[12px]">👀 3 members</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#e01e5a] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Collaboration in action
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center text-orange-600">
                  <Globe size={16} />
                </div>
                <span className="text-[14px] font-medium">Team updates and shared files</span>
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
            <a href={linkUrl} className="text-[#1264a3] font-semibold flex items-center gap-2 hover:underline">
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
      icon: <Download className="text-[#1d1c1d]" size={32} />,
      title: "Create and manage channels",
      description: "Admins can create specific channels for projects or teams, ensuring conversations and resources stay organized.",
      link: "Learn about channels"
    },
    {
      icon: <Globe className="text-[#1d1c1d]" size={32} />,
      title: "Assign members effectively",
      description: "Admins can add specific members to channels, ensuring the right people are in the right conversations and nothing gets lost.",
      link: ""
    },
    {
      icon: <Globe className="text-[#1d1c1d]" size={32} />,
      title: "Structured teamwork",
      description: "Channels and member assignments help teams collaborate better, keep track of tasks, and maintain organized workflows.",
      link: "Get started with admin tools"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">Organize your team with channels</h2>
        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          Admins can structure teams by creating channels, assigning members, and maintaining a clear flow of communication. Work becomes organized, searchable, and more productive.
        </p>
      </div>
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-3 gap-12">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="mb-6">{item.icon}</div>
            <h3 className="text-[20px] font-bold text-[#1d1c1d] mb-4">{item.title}</h3>
            <p className="text-[16px] text-[#1d1c1d] mb-6 leading-relaxed flex-grow">{item.description}</p>
            {item.link && (
              <a href="#" className="text-[#1264a3] font-semibold flex items-center gap-2 hover:underline">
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
      tag: "Tips",
      title: "How to assign members to specific channels",
      image: "https://picsum.photos/seed/slack-blog-1/600/400",
      link: "READ STORY"
    },
    {
      tag: "Guide",
      title: "Creating structured teams for better collaboration",
      image: "https://picsum.photos/seed/slack-blog-2/600/400",
      link: "LEARN MORE"
    },
    {
      tag: "Tips",
      title: "Maximize teamwork with Admin tools",
      image: "https://picsum.photos/seed/slack-blog-3/600/400",
      link: "READ STORY"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Take control of team collaboration</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-4 flex flex-col hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="mb-6 overflow-hidden">
                <img src={card.image} alt={card.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-gray-500 mb-2">{card.tag}</p>
              <h3 className="text-[24px] font-bold text-[#1d1c1d] mb-12 leading-tight flex-grow">{card.title}</h3>
              <div className="flex items-center justify-between text-[#1264a3] font-bold text-[14px] tracking-widest">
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
    "How do I create a new channel?",
    "Can I assign members to multiple channels?",
    "How do I organize teams effectively?",
    "Is there a way to track channel activity?",
    "Can I restructure channels after creation?"
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Frequently asked questions</h2>
        <div className="border-t border-gray-200">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className="text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#1264a3] transition-colors">{faq}</span>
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
                      Admin can create channels, assign members, and structure teams efficiently. Each channel can have specific members, ensuring organized communication and collaboration.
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
      {/* Curved background effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#7C5CFF] rounded-b-[50%] scale-x-150 -translate-y-[80%]"></div>
      
      <div className="relative z-10 max-w-[1440px] mx-auto text-center">
        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">Empower your team with structured collaboration</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all">GET STARTED</button>
          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">TALK TO SALES</button>
        </div>
      </div>
    </section>
  );
};


export default function OrganizedTeam() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">
      
      <Hero />
      
      <FeatureSection 
        title="Create channels for structured work"
        description="Admins can create channels for teams or projects and ensure conversations stay organized and accessible."
        image="https://picsum.photos/seed/slack-feature-1/1200/800"
        imageLeft={true}
      />
      
      <FeatureSection 
        title="Assign members to channels"
        description="Add members to specific channels so everyone is in the right place at the right time."
        linkText="Learn more about channel assignments"
        linkUrl="#"
        image="https://picsum.photos/seed/slack-feature-2/1200/800"
      />
      
      <FeatureSection 
        title="Collaborate and manage efficiently"
        description="Admins and team members can collaborate within channels, share files, and manage tasks effectively for better productivity."
        image="https://picsum.photos/seed/slack-feature-3/1200/800"
        imageLeft={true}
      />
      
      <ThreeColumnSection />
      
      <BlogSection />
      
      <FAQSection />
      
      <CTASection />
      
    </div>
  );
}