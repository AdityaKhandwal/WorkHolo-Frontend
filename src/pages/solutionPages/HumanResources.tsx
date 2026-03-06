import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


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
  Calendar,
  ClipboardList,
  History,
  Users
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
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6">HUMAN RESOURCES</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            Streamline Candidate Communication with Smart Calling
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            Connect with top talent faster. Manage recruitment calls, schedule interviews, and track candidate history all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#7C5CFF] text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-[#7C5CFF] transition-all uppercase">START CAMPAIGN</button>
            <button className="border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all uppercase">SEE DEMO</button>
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
              {/* Floating preview bubbles */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[15%] right-[45%] bg-[#36c5f0] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Interview scheduled
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                  <ClipboardList size={16} />
                </div>
                <span className="text-[14px] font-medium">Candidate feedback updated</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#e01e5a] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Call in progress...
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center text-orange-600">
                  <History size={16} />
                </div>
                <span className="text-[14px] font-medium">Track candidate history</span>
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
      icon: <History className="text-[#1d1c1d]" size={32} />,
      title: "Candidate history tracking",
      description: "Get full context of every interaction, from the first outreach call to the final offer letter, all in one candidate profile.",
      link: "Learn about tracking"
    },
    {
      icon: <Globe className="text-[#1d1c1d]" size={32} />,
      title: "Secure and compliant",
      description: "Built-in compliance for recruitment data handling. Keep candidate information safe and follow global privacy standards.",
      link: ""
    },
    {
      icon: <Users className="text-[#1d1c1d]" size={32} />,
      title: "Mobile recruitment",
      description: "Call candidates and update records from anywhere. Our mobile-first interface ensures you never miss a top talent.",
      link: "Try the Mobile App"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">Recruitment Calling at a glance</h2>
        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          Everything you need to manage candidate outreach and build your dream team. Reduce time-to-hire with smarter communication tools.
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
      title: "Mastering the first candidate call for better conversion",
      image: "https://picsum.photos/seed/hr-blog-1/600/400",
      link: "READ STORY"
    },
    {
      tag: "Guide",
      title: "How to scale your recruitment outreach effectively",
      image: "https://picsum.photos/seed/hr-blog-2/600/400",
      link: "LEARN MORE"
    },
    {
      tag: "Tips",
      title: "Improving candidate experience via phone communication",
      image: "https://picsum.photos/seed/hr-blog-3/600/400",
      link: "READ STORY"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Recruitment Insights</h2>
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
    "How do I start a calling campaign?",
    "Can I record calls for training purposes?",
    "Does it integrate with my existing ATS?",
    "Is candidate data secure and private?",
    "How do I track call outcomes and feedback?"
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Frequently asked questions about recruitment calling</h2>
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
                      Our platform allows you to launch campaigns instantly. You can enable call recording for quality assurance, and we support integrations with major Applicant Tracking Systems. All data is encrypted and compliant with global privacy standards.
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
        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">Transform your recruitment process</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all uppercase">GET STARTED</button>
          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all uppercase">TALK TO HR EXPERT</button>
        </div>
      </div>
    </section>
  );
};


export default function RecruitmentCalling() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">
      
      <Hero />
      
      <FeatureSection 
        title="Candidate calling campaigns"
        description="Launch high-volume outreach campaigns to reach more candidates in less time. Automate your first-touch recruitment calls and scale your hiring efforts."
        image="https://picsum.photos/seed/hr-calling/1200/800"
        imageLeft={true}
      />
      
      <FeatureSection 
        title="Interview scheduling calls"
        description="Sync with your team's calendars and schedule interviews directly during the call. Reduce back-and-forth emails and speed up the hiring cycle."
        linkText="Explore Scheduling Tools"
        linkUrl="#"
        image="https://picsum.photos/seed/hr-scheduling/1200/800"
      />
      
      <FeatureSection 
        title="Call notes & feedback"
        description="Capture key insights during every conversation. Add notes and ratings to candidate profiles instantly for better team collaboration and decision making."
        image="https://picsum.photos/seed/hr-notes/1200/800"
        imageLeft={true}
      />
      
      <ThreeColumnSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    
    </div>
  );
}

