import React, { useState } from "react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


const FAQItem = ({ question, children }: { question: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-[18px] md:text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#7C5CFF]">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={24} />
      </button>
      {isOpen && (
        <div className="pb-6 text-[16px] text-[#616061] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

export default function WhatsNew() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d] selection:bg-[#7C5CFF] selection:text-white">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
            PRODUCT UPDATES
          </span>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] tracking-tight mb-6">
            What's New in Our Dialer Platform.
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-8 max-w-lg">
            Explore the latest features, improvements, and bug fixes we've rolled out to help your team communicate better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white text-[15px] font-bold rounded-md hover:opacity-90 transition-all">
              VIEW CHANGELOG
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-[#7C5CFF] hover:text-white transition-all">
              SUBSCRIBE TO UPDATES
            </button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
        >
          <img
            src="https://picsum.photos/seed/updates-hero/1200/800"
            alt="Product Updates Interface"
            className="w-full aspect-[16/10] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Play fill="#7C5CFF" className="text-[#7C5CFF] ml-1" size={32} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature 1: Version 1.0 & 1.1 */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/version1/800/600"
            alt="Version 1.0 and 1.1"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <span className="text-[13px] font-black tracking-widest uppercase text-[#7C5CFF] mb-4 block">
            VERSION 1.0 & 1.1
          </span>
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            Laying the Foundation for Team Collaboration.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            We started with a robust user registration system and organization creation. With Version 1.1, we introduced direct messaging and email invites to bring your whole team together instantly.
          </p>
          <ul className="space-y-3 text-[16px] text-[#1d1c1d]">
            <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> User registration system added</li>
            <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> Organization & Team creation</li>
            <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> Direct messaging & Email invites</li>
          </ul>
        </div>
      </section>

      {/* Feature 2: Version 1.2 & 1.3 */}
      <section className="py-24 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[13px] font-black tracking-widest uppercase text-[#7C5CFF] mb-4 block">
              VERSION 1.2 & 1.3
            </span>
            <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
              Advanced Controls and Enhanced Security.
            </h2>
            <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
              Our latest updates focus on giving you more control. Role-based access ensures security, while browser notifications and session tracking keep you informed and safe.
            </p>
            <ul className="space-y-3 text-[16px] text-[#1d1c1d] mb-8">
              <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> Role-based access control</li>
              <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> Communication preference settings</li>
              <li className="flex items-center gap-2 font-bold"><ArrowRight size={16} className="text-[#7C5CFF]" /> Browser notifications & Session tracking</li>
            </ul>
            <button className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
              Learn more about security updates <ArrowRight size={18} />
            </button>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://picsum.photos/seed/security/800/600"
              alt="Security Updates"
              className="w-full rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-black text-center mb-16">Update FAQ</h2>
        <div className="space-y-2">
          <FAQItem question="How often do you release updates?">
            We typically release minor updates every two weeks and major version upgrades once a month to ensure the best experience.
          </FAQItem>
          <FAQItem question="Will my settings be saved after an update?">
            Yes, all your organization settings, team structures, and user preferences are preserved across all version updates.
          </FAQItem>
          <FAQItem question="How do I enable browser notifications?">
            You can enable them in your Communication Preference settings introduced in Version 1.2.
          </FAQItem>
          <FAQItem question="What is security session tracking?">
            It allows you to see all active devices logged into your account and terminate any suspicious sessions for added security.
          </FAQItem>
          <FAQItem question="Can I request new features?">
            Absolutely! We build our roadmap based on user feedback. Reach out to our support team with your suggestions.
          </FAQItem>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-[#7C5CFF] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute bottom-0 left-0 w-full h-[30%] bg-white rounded-[100%_100%_0_0] transform scale-x-150 translate-y-1/2"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-[40px] md:text-[56px] font-black text-white mb-12">
            Experience the latest dialer features today
          </h2>
          <div className="flex justify-center">
            <button className="px-10 py-5 bg-white text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-gray-100 transition-all uppercase tracking-wider">
              GET STARTED NOW
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
