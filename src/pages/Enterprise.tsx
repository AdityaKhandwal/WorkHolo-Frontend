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
  Users,
  Shield,
  Zap,
  Phone,
  BarChart3,
  Lock,
  Layers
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
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6 text-[#7C5CFF]">WORKHOLO ENTERPRISE</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            Scalability, Control, and Security for Large Teams
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            The all-in-one, fully unlocked version of WorkHolo designed for large organizations, BPOs, and call centers that need advanced management and compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#7C5CFF] text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-[#7C5CFF] transition-all">GET STARTED</button>
            <button className="border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">CONTACT SALES</button>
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
                Enterprise Dialer
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-[#7C5CFF]">
                  <Users size={16} />
                </div>
                <span className="text-[14px] font-medium">Advanced Role Control</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#7C5CFF] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Compliance Dashboards
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-50 rounded flex items-center justify-center text-[#7C5CFF]">
                  <Shield size={16} />
                </div>
                <span className="text-[14px] font-medium">Global Security</span>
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
      icon: <Shield className="text-[#7C5CFF]" size={32} />,
      title: "Enhanced Security & Compliance",
      description: "Enterprise-grade protection with custom password policies, session management, and full audit logs (TS13, TS14).",
      link: "View Security Specs"
    },
    {
      icon: <Users className="text-[#7C5CFF]" size={32} />,
      title: "Advanced Role Control",
      description: "Full customization of Owner, Admin, and Member roles. Manage module visibility for Sales, Customer Service, and Marketing (TS03).",
      link: ""
    },
    {
      icon: <BarChart3 className="text-[#7C5CFF]" size={32} />,
      title: "Detailed Analytics & Reports",
      description: "Access working hours, login sessions, break times, and productivity dashboards across the whole organization (TS10, TS14).",
      link: "Explore Analytics"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">Built for Enterprise Scale</h2>
        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          WorkHolo Enterprise unlocks the full platform potential, including scalability, control, and advanced features for organizations with hundreds or thousands of users.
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
      tag: "Case Study",
      title: "How a 500-user call center optimized performance with WorkHolo",
      image: "https://picsum.photos/seed/enterprise-call/600/400",
      link: "READ STORY"
    },
    {
      tag: "Compliance",
      title: "Ensuring corporate data protection in large-scale organizations",
      image: "https://picsum.photos/seed/compliance-guide/600/400",
      link: "LEARN MORE"
    },
    {
      tag: "Scalability",
      title: "Managing thousands of channels without losing team alignment",
      image: "https://picsum.photos/seed/scale-team/600/400",
      link: "READ STORY"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Enterprise Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-4 flex flex-col hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="mb-6 overflow-hidden">
                <img src={card.image} alt={card.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-gray-500 mb-2">{card.tag}</p>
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
    "Who is WorkHolo Enterprise for?",
    "How does it differ from standard or free plans?",
    "What kind of role-based access control is available?",
    "Can we integrate with our existing CRM or ERP?",
    "What kind of analytics can we track?"
  ];

  const answers = [
    "Enterprise is for large companies, BPOs, call centers, or any organization that needs hundreds or thousands of users with advanced management.",
    "Enterprise plans unlock full scalability, control, and advanced features like unlimited teams, priority support, and enhanced security controls.",
    "You get full customization of Owner, Admin, and Member roles, with the ability to manage module visibility for specific departments.",
    "Yes, WorkHolo Enterprise supports integration with other software like CRM and ERP systems, along with custom branding and workflows.",
    "You can track working hours, login sessions, break times, and overall productivity through detailed dashboards and audit logs."
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">Enterprise FAQ</h2>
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
                      {answers[idx]}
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
        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">Empower your large organization with WorkHolo</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all">START FREE TRIAL</button>
          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">TALK TO SALES</button>
        </div>
      </div>
    </section>
  );
};


export default function Enterprise() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">
      
      <Hero />
      
      <FeatureSection 
        title="Unlimited Scalability & Control"
        description="Create hundreds of channels and assign role-based access so only certain managers can manage them. WorkHolo Enterprise is built to handle thousands of members without compromising on performance."
        image="https://picsum.photos/seed/enterprise-scale/1200/800"
        imageLeft={true}
      />
      
      <FeatureSection 
        title="Custom Communication Preferences"
        description="Set organization-wide, team-based, or user-based messaging preferences. Ensure all communication follows corporate compliance rules while maintaining selective user messaging (TS07)."
        linkText="Learn about compliance"
        linkUrl="#"
        image="https://picsum.photos/seed/compliance/1200/800"
      />
      
      <FeatureSection 
        title="Priority Support & Dedicated Management"
        description="Get faster support, a dedicated account manager, and guaranteed uptime with our Enterprise SLA. We ensure your organization stays connected 24/7."
        image="https://picsum.photos/seed/priority-support/1200/800"
        imageLeft={true}
      />
      
      <ThreeColumnSection />
      <BlogSection />
      <FAQSection />
      <CTASection />
    
    </div>
  );
}
