import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Search,
  ChevronDown,
  Check,
  Plus,
  ArrowRight,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Download,
  BookOpen,
  TrendingUp,
  Users,
  Cpu,
  PhoneCall,
} from "lucide-react";

// --- Components ---

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white";
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles =
    "px-4 py-3 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200 text-center inline-block";
  const variants = {
    primary: "bg-slack-purple text-white hover:bg-slack-purple-hover",
    outline:
      "border-2 border-slack-purple text-slack-purple hover:border-slack-purple-hover hover:bg-gray-50",
    white: "bg-white text-slack-purple hover:bg-gray-100",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const NavItem = ({
  label,
  hasDropdown = false,
}: {
  label: string;
  hasDropdown?: boolean;
}) => (
  <div className="flex items-center gap-1 cursor-pointer hover:text-slack-purple transition-colors font-bold text-[15px]">
    {label}
    {hasDropdown && <ChevronDown size={14} />}
  </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="text-[13px] font-bold tracking-[0.1em] uppercase mb-4 text-slack-purple">
    {children}
  </div>
);

const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-6">
      <button
        className="flex justify-between items-center w-full text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-xl font-bold group-hover:text-slack-purple transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function BlogApp() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-slack-purple selection:text-white">
      {/* Navigation */}

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>KNOWLEDGE HUB</SectionLabel>
            <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
              Mastering the Art of Modern Communication
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-gray-700 leading-relaxed max-w-lg">
              Expert insights on sales productivity, remote team management, and the future of AI-driven business communication.
            </p>

            <div className="space-y-4 mb-10">
              <p className="font-bold text-sm">
                Explore our top industry topics:
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <TrendingUp size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4 decoration-slack-purple">
                    SALES PRODUCTIVITY
                  </span>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <Users size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4 decoration-slack-purple">
                    REMOTE TEAMS
                  </span>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <Cpu size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4 decoration-slack-purple">
                    AI IN BUSINESS
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="px-10">
                BROWSE ARTICLES
              </Button>
              <Button variant="outline" className="px-10">
                JOIN NEWSLETTER
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-slack-purple/5 rounded-3xl p-4 lg:p-8">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-slack-purple h-8 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-slack-purple/10 flex items-center justify-center text-slack-purple">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h3 className="font-black text-xl">Sales Productivity</h3>
                      <p className="text-sm text-gray-500">Latest Insight</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <h4 className="font-bold mb-2">How dialer platforms improve sales productivity</h4>
                      <p className="text-sm text-gray-600">Discover the metrics that matter and how automation drives revenue...</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-bold text-slack-purple">5 MIN READ</span>
                        <ArrowRight size={16} className="text-slack-purple" />
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <h4 className="font-bold mb-2">AI in business communication</h4>
                      <p className="text-sm text-gray-600">The future of customer interaction is here. Learn how AI is changing the game...</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-bold text-slack-purple">8 MIN READ</span>
                        <ArrowRight size={16} className="text-slack-purple" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sales Productivity Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-[400px] flex flex-col">
                <div className="p-6 border-b">
                  <h3 className="font-black text-xl">Productivity Metrics</h3>
                </div>
                <div className="flex-1 p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Call Volume</span>
                    <span className="text-slack-purple font-black">+45%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-slack-purple h-full w-[85%]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Lead Conversion</span>
                    <span className="text-slack-purple font-black">+22%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-slack-purple h-full w-[60%]" />
                  </div>
                  <div className="mt-8 p-4 bg-slack-purple/5 rounded-xl border border-slack-purple/10">
                    <p className="text-sm text-gray-700 italic">
                      "Implementing a smart dialer reduced our manual tasks by 3 hours per agent daily."
                    </p>
                    <p className="mt-2 text-xs font-bold">— Head of Sales, TechCorp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionLabel>SALES STRATEGY</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              How dialer platforms improve sales productivity
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Modern dialers are more than just automated calling tools. They are productivity engines that eliminate manual data entry, optimize call timing, and provide real-time coaching to your sales force.
            </p>
            <Button variant="outline">READ FULL ARTICLE</Button>
          </div>
        </div>
      </section>

      {/* Remote Teams Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionLabel>REMOTE MANAGEMENT</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              Best practices for managing remote teams
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Managing a distributed workforce requires new strategies for communication and accountability. Learn how to foster culture and maintain high performance across time zones.
            </p>
            <Button variant="outline">EXPLORE STRATEGIES</Button>
          </div>
          <div>
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="grid grid-cols-2 gap-4 h-[300px]">
                <div className="bg-slack-purple/10 rounded-2xl p-6 flex flex-col justify-between">
                  <Users size={32} className="text-slack-purple" />
                  <div>
                    <div className="font-black text-2xl">98%</div>
                    <p className="text-xs font-bold text-gray-500">TEAM ENGAGEMENT</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 flex flex-col justify-between">
                  <Globe size={32} className="text-gray-400" />
                  <div>
                    <div className="font-black text-2xl">24/7</div>
                    <p className="text-xs font-bold text-gray-500">GLOBAL SYNC</p>
                  </div>
                </div>
                <div className="col-span-2 bg-slack-purple text-white rounded-2xl p-6">
                  <h4 className="font-bold mb-2">Remote Culture Checklist</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center gap-2"><Check size={14} /> Daily async standups</li>
                    <li className="flex items-center gap-2"><Check size={14} /> Virtual coffee breaks</li>
                    <li className="flex items-center gap-2"><Check size={14} /> Transparent goal tracking</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Communication Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="bg-white rounded-xl shadow-lg p-8 h-[400px] flex flex-col justify-center text-center">
                <div className="w-20 h-20 bg-slack-purple/10 rounded-full flex items-center justify-center text-slack-purple mx-auto mb-6">
                  <PhoneCall size={40} />
                </div>
                <h3 className="text-2xl font-black mb-4">Smart Dialing</h3>
                <p className="text-gray-600 mb-8">
                  "The right message, to the right person, at the perfect time."
                </p>
                <div className="flex justify-center gap-4">
                  <div className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold">PERSONALIZED</div>
                  <div className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold">TIMELY</div>
                  <div className="px-4 py-2 bg-gray-100 rounded-full text-xs font-bold">EFFECTIVE</div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionLabel>CUSTOMER EXPERIENCE</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              Improving customer communication with smart dialers
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Smart dialers use data to ensure your agents are connecting with customers when they are most likely to engage. This leads to better conversations and higher customer satisfaction.
            </p>
            <Button variant="outline">LEARN MORE</Button>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <SectionLabel>LATEST INSIGHTS</SectionLabel>
          <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
            Featured Industry Topics
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Stay ahead of the curve with our deep dives into the future of business communication.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-8">
          {[
            {
              title: "Call center performance strategies",
              desc: "How to optimize your workforce for maximum efficiency and agent satisfaction.",
              tag: "OPERATIONS",
              color: "bg-blue-50"
            },
            {
              title: "AI in business communication",
              desc: "Why artificial intelligence is no longer optional for modern sales teams.",
              tag: "TECHNOLOGY",
              color: "bg-purple-50"
            },
            {
              title: "The future of VoIP",
              desc: "What the next decade holds for voice over IP and cloud communication.",
              tag: "TRENDS",
              color: "bg-orange-50"
            }
          ].map((article) => (
            <div key={article.title} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className={`w-12 h-12 rounded-xl ${article.color} flex items-center justify-center mb-6`}>
                <BookOpen size={24} className="text-slack-purple" />
              </div>
              <div className="text-xs font-black text-slack-purple mb-2 tracking-widest">{article.tag}</div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-slack-purple transition-colors">{article.title}</h3>
              <p className="text-gray-600 text-sm mb-6">{article.desc}</p>
              <div className="flex items-center gap-2 font-bold text-sm text-slack-purple cursor-pointer">
                READ ARTICLE <ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-[32px] lg:text-[44px] font-black text-center mb-16">
            Common Questions
          </h2>
          <div className="space-y-0">
            <FAQItem
              question="How do dialer platforms improve sales productivity?"
              answer="Dialer platforms automate the dialing process, allowing agents to spend more time talking to prospects and less time manually inputting numbers. They also provide tools like local presence, voicemail drop, and CRM integration to streamline the entire sales workflow."
            />
            <FAQItem
              question="What are the best practices for managing remote teams?"
              answer="Key practices include setting clear expectations, using the right communication tools, fostering a culture of transparency, and ensuring remote agents have the same access to resources and coaching as in-office staff."
            />
            <FAQItem
              question="How does AI improve business communication?"
              answer="AI can analyze call sentiment, provide real-time suggestions to agents, automate transcription, and even predict the best time to call a lead based on historical data, making every interaction more effective."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
}
