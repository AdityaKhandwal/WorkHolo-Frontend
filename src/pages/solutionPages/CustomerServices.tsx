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
  Phone,
  Clock,
  Database,
  Headset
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
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6">CUSTOMER SUPPORT</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            Deliver Faster Customer Support with Smart Call Management
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            Empower your support team with advanced call routing, real-time queue management, and integrated customer data to provide exceptional service every time.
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
                <img src="https://picsum.photos/seed/support-agent-1/400/400" alt="Support Agent" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              {/* Main character 2 */}
              <div className="absolute bottom-[5%] right-[0%] w-[200px] h-[200px] rounded-full bg-[#e01e5a] overflow-hidden border-8 border-white">
                <img src="https://picsum.photos/seed/support-agent-2/400/400" alt="Support Agent" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              
              {/* Floating bubbles */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[15%] right-[45%] bg-[#36c5f0] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Intelligent Call Routing
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                  <Phone size={16} />
                </div>
                <span className="text-[14px] font-medium">Active Call: ID #8821</span>
              </motion.div>

              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-[45%] right-[48%] bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-2"
              >
                <span className="text-[12px]">⏱️ 0:45 wait time</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#e01e5a] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Real-time Queue Sync
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center text-orange-600">
                  <Database size={16} />
                </div>
                <span className="text-[14px] font-medium">Customer History Loaded</span>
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
      icon: <Database className="text-[#1d1c1d]" size={32} />,
      title: "Comprehensive Customer History",
      description: "Access a complete timeline of every customer interaction, including previous calls, emails, and chat transcripts for personalized support.",
      link: "Learn about data sync"
    },
    {
      icon: <Plus className="text-[#1d1c1d]" size={32} />,
      title: "Seamless Ticket Integration",
      description: "Automatically create support tickets from calls. Sync data with your CRM to keep your team informed and your records up to date.",
      link: ""
    },
    {
      icon: <Globe className="text-[#1d1c1d]" size={32} />,
      title: "Global Support Infrastructure",
      description: "Manage calls across different regions and time zones with a unified platform designed for global support teams.",
      link: "View global features"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">Unified tools for world-class support</h2>
        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          Our platform integrates call management with your existing support workflows. From customer history to ticket creation, everything is designed to help your agents work faster.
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
      title: "How to reduce average handle time with smart routing",
      image: "https://picsum.photos/seed/support-blog-1/600/400",
      link: "READ STORY"
    },
    {
      tag: "Guide",
      title: "Best practices for call queue management during peak hours",
      image: "https://picsum.photos/seed/support-blog-2/600/400",
      link: "LEARN MORE"
    },
    {
      tag: "Tips",
      title: "Using call recordings to train world-class support agents",
      image: "https://picsum.photos/seed/support-blog-3/600/400",
      link: "READ STORY"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Insights for support leaders</h2>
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
    "How does inbound call routing work?",
    "Can I integrate this with my existing CRM?",
    "Is call recording compliant with privacy laws?",
    "How do I manage high call volumes?",
    "Can agents work remotely with this system?"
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
                      Our smart support platform uses advanced algorithms to route calls, sync with your CRM for real-time data access, and provides secure recording for quality assurance. Agents can access the system from anywhere with an internet connection.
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
        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">Transform your customer support experience today</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all">GET STARTED</button>
          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">TALK TO SALES</button>
        </div>
      </div>
    </section>
  );
};


export default function CustomerServicePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">
      
      <Hero />
      
      <FeatureSection 
        title="Smart Inbound Call Routing"
        description="Automatically direct customers to the right agent based on their needs, language, or previous history. Reduce wait times and improve first-call resolution."
        image="https://picsum.photos/seed/call-routing/1200/800"
        imageLeft={true}
      />
      
      <FeatureSection 
        title="Real-time Call Queue Management"
        description="Monitor live call volumes and agent availability. Dynamically adjust queues to handle peak times and ensure no customer is left waiting."
        linkText="Explore queue analytics"
        linkUrl="#"
        image="https://picsum.photos/seed/call-queue/1200/800"
      />
      
      <FeatureSection 
        title="High-Quality Call Recording"
        description="Securely record and store every customer interaction for quality assurance, training, and compliance. Access recordings instantly from the customer profile."
        image="https://picsum.photos/seed/call-recording/1200/800"
        imageLeft={true}
      />
      
      <ThreeColumnSection />
      
      <BlogSection />
      
      <FAQSection />
      
      <CTASection />
      
    </div>
  );
}
