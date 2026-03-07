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
  MessageSquare,
  Users,
  LayoutDashboard,
  PlayCircle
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
          <p className="text-[14px] font-bold tracking-widest uppercase mb-6">INTERACTIVE DEMO</p>
          <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-tight text-[#1d1c1d] mb-8">
            See the Dialer WebApp in action
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] mb-10 max-w-[500px]">
            Explore our comprehensive communication suite. From seamless registration to advanced analytics, see how we transform team collaboration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#7C5CFF] text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-[#7C5CFF] transition-all">WATCH THE DEMO</button>
            <button className="border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">EXPLORE DASHBOARDS</button>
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
                New team created successfully
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[30%] right-[40%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-[#7C5CFF]">
                  <MessageSquare size={16} />
                </div>
                <span className="text-[14px] font-medium">Direct message from Sarah</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute bottom-[25%] right-[25%] bg-[#7C5CFF] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg"
              >
                Live Dashboard Updated
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-[15%] right-[28%] bg-white p-3 rounded-lg shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-[#7C5CFF]">
                  <LayoutDashboard size={16} />
                </div>
                <span className="text-[14px] font-medium">Real-time call analytics</span>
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
      icon: <Users className="text-[#7C5CFF]" size={32} />,
      title: "Team Management",
      description: "Create teams, assign roles, and manage permissions with our intuitive administrative interface.",
      link: "View team features"
    },
    {
      icon: <MessageSquare className="text-[#7C5CFF]" size={32} />,
      title: "Direct Messaging",
      description: "Fast, reliable, and secure messaging for individuals and channels to keep everyone in sync.",
      link: ""
    },
    {
      icon: <LayoutDashboard className="text-[#7C5CFF]" size={32} />,
      title: "Overview Dashboards",
      description: "Get a bird's-eye view of your entire operation with customizable real-time data visualizations.",
      link: "Explore analytics"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">

      <div className="max-w-[1440px] mx-auto text-center mb-16">
        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] mb-6">
          Everything you need to manage communication
        </h2>

        <p className="text-[18px] text-[#1d1c1d] max-w-[800px] mx-auto leading-relaxed">
          Our interactive demo walks you through the core pillars of the Dialer WebApp, showing you exactly how to streamline your workflow.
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
      tag: "Tutorial",
      title: "How to set up your first team in under 5 minutes",
      image: "https://picsum.photos/seed/dialer-demo-1/600/400",
      link: "WATCH GUIDE"
    },
    {
      tag: "Case Study",
      title: "Scaling communication for remote-first organizations",
      image: "https://picsum.photos/seed/dialer-demo-2/600/400",
      link: "LEARN MORE"
    },
    {
      tag: "Insights",
      title: "Maximizing productivity with channel-based messaging",
      image: "https://picsum.photos/seed/dialer-demo-3/600/400",
      link: "READ STORY"
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f4ede4]">
      <div className="max-w-[1440px] mx-auto">

        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">
          Deep dive into the WebApp features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-4 flex flex-col hover:shadow-xl transition-shadow cursor-pointer group">

              <div className="mb-6 overflow-hidden">
                <img src={card.image} alt={card.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>

              <p className="text-[14px] text-gray-500 mb-2">{card.tag}</p>

              <h3 className="text-[24px] font-bold text-[#1d1c1d] mb-12 leading-tight flex-grow">
                {card.title}
              </h3>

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
    "How do I register for the full version?",
    "Can I invite my team to the demo?",
    "What data is included in the overview dashboards?",
    "How secure is the direct messaging system?",
    "Are there different channel types available?"
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-white">

      <div className="max-w-[800px] mx-auto">

        <h2 className="text-[32px] md:text-[44px] font-bold text-[#1d1c1d] text-center mb-16">
          Frequently asked questions about the demo
        </h2>

        <div className="border-t border-gray-200">

          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200">

              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span className="text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#7C5CFF] transition-colors">
                  {faq}
                </span>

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
                      The Dialer WebApp demo provides a full walkthrough of our core features. Registration is simple, and you can explore the interface exactly as your team would in a live environment.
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

        <h2 className="text-[48px] md:text-[64px] font-bold text-white mb-12">
          Ready to transform your team communication?
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#7C5CFF] px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:bg-gray-100 transition-all">
            WATCH DEMO
          </button>

          <button className="border-[1.5px] border-white text-white px-10 py-5 rounded-[4px] font-bold text-[14px] tracking-widest hover:border-[2.5px] transition-all">
            LEARN MORE
          </button>
        </div>

      </div>

    </section>
  );
};


export default function DialerDemo() {

  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d]">

      <Hero />

      <FeatureSection 
        title="Seamless Registration & Login"
        description="Experience our frictionless onboarding process. Secure authentication ensures your team's data remains private from the very first click."
        image="https://picsum.photos/seed/dialer-login/1200/800"
        imageLeft={true}
      />

      <FeatureSection 
        title="Effortless Team Creation"
        description="Build your organization's structure in seconds. Create teams, invite members, and set up your workspace with zero complexity."
        linkText="See Team Management"
        linkUrl="#"
        image="https://picsum.photos/seed/dialer-team/1200/800"
      />

      <FeatureSection 
        title="Real-time Messaging & Channels"
        description="Keep the conversation flowing with direct messaging and organized channels. Share files, react to messages, and stay connected."
        image="https://picsum.photos/seed/dialer-chat/1200/800"
        imageLeft={true}
      />

      <ThreeColumnSection />
      <BlogSection />
      <FAQSection />
      <CTASection />

    </div>
  );
}
