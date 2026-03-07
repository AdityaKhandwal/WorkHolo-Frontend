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
  Plus,
  ArrowRight,
  Code,
  Terminal,
  ShieldCheck,
  Users,
  Layout,
  Zap
} from 'lucide-react';

// --- Components ---

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
            Build the future of communication
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            Join Workholo and help us redefine how teams connect. We're building a world-class dialer WebApp that solves real-world problems for thousands of users globally.
          </p>
          <div className="space-y-4">
            <p className="font-bold text-sm uppercase tracking-widest text-gray-500">Why join our engineering team:</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">HANDS-ON EXPERIENCE</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">REAL-WORLD TESTING</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">TECH INNOVATION</span>
              </div>
            </div>
          </div>
          <button className="px-10 py-4 text-sm font-bold text-black border-2 border-black rounded-md hover:bg-gray-50 transition-colors uppercase tracking-widest">
            Explore Open Roles
          </button>
        </div>
        <div className="relative">
          <div className="bg-[#7C5CFF] rounded-2xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="ml-4 text-white/50 text-xs font-mono"># engineering-careers</div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Code className="text-white" size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Frontend Dev</span>
                    <span className="text-white/40 text-xs">Now Hiring</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Mastering real-time notifications and dashboard analytics 👇</p>
                  <div className="mt-3 bg-white rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white">
                        <Zap size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Apply for Frontend</div>
                        <div className="text-[10px] text-gray-400">React • WebSockets</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Terminal className="text-white" size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Backend Engineer</span>
                    <span className="text-white/40 text-xs">High Priority</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Solving complex TS01–TS15 scenarios in real-time.</p>
                  <div className="mt-2 flex gap-2">
                    <div className="bg-white/10 px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                      🚀 <span className="text-[10px]">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">{label}</p>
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

const RolesTable = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 0, title: "Engineering & QA", description: "Build and test the core dialer WebApp with real-world scenarios." },
    { id: 1, title: "Product & Design", description: "Shape the user experience and define the roadmap for our modules." },
    { id: 2, title: "Customer Success", description: "Help our users master the dashboard and solve their communication needs." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">Join our growing team</h2>
      <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed">
        We're looking for talented individuals to help us build, scale, and support our next-generation communication platform.
      </p>
      
      <div className="grid lg:grid-cols-2 gap-12 items-start text-left">
        <div className="bg-[#f4ede4] rounded-3xl p-8 lg:p-12 shadow-inner">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-bold text-gray-400"># open-roles</div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-2">Current Openings</h3>
              <p className="text-sm text-gray-400">Find the role that matches your expertise</p>
            </div>
            <div className="p-6">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-50">
                    <th className="pb-3 font-medium">Role</th>
                    <th className="pb-3 font-medium">Department</th>
                    <th className="pb-3 font-medium">Location</th>
                    <th className="pb-3 font-medium">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="group">
                    <td className="py-4 font-bold">Frontend Developer</td>
                    <td className="py-4 text-gray-500">Engineering</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">Remote</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full font-bold text-[10px]">Full-time</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Backend Engineer</td>
                    <td className="py-4 text-gray-500">Engineering</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">Hybrid</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full font-bold text-[10px]">Full-time</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">QA Specialist</td>
                    <td className="py-4 text-gray-500">Quality Assurance</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">Remote</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full font-bold text-[10px]">Full-time</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          {tabs.map((tab) => (
            <div 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-8 rounded-2xl border-2 transition-all cursor-pointer ${
                activeTab === tab.id 
                ? 'border-black bg-white shadow-lg' 
                : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <h4 className="text-xl font-black mb-2">{tab.title}</h4>
              <p className="text-gray-600 mb-4">{tab.description}</p>
              {activeTab === tab.id && (
                <button className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
                  View all roles <ArrowRight size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "What is the interview process like?", a: "Our process is designed to be transparent and collaborative. It typically involves a technical discussion focused on real-world problem-solving (TS01–TS15 scenarios) and a culture fit conversation." },
    { q: "Do you offer remote work?", a: "Yes, we support a flexible work model. Many of our roles are fully remote, while others follow a hybrid approach depending on the team's needs." },
    { q: "What kind of projects will I work on?", a: "You'll be working on our core dialer WebApp, implementing features like real-time notifications, security modules, and advanced dashboard analytics." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-16 tracking-tight">Careers FAQ</h2>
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

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
      <main>
        <Hero />
        
        {/* Tech Stack Section */}
        <FeatureSection 
          label="Our Tech Stack"
          title="Innovate with modern tools and real-time tech"
          description="Work with React, Node.js, and WebSockets to build seamless communication experiences. We emphasize hands-on experience with our WebApp, from real-time notifications to complex dashboard analytics."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-24 bg-[#7C5CFF] p-4 flex flex-col gap-4">
                  <div className="w-full aspect-square bg-white/20 rounded-lg flex items-center justify-center"><Code className="text-white" size={24} /></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg flex items-center justify-center"><Terminal className="text-white" size={24} /></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg flex items-center justify-center"><Layout className="text-white" size={24} /></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># tech-stack</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex items-center justify-center flex-shrink-0 text-[#7C5CFF]"><Zap size={20} /></div>
                      <div>
                        <div className="text-xs font-bold">Real-time Engine</div>
                        <p className="text-xs text-gray-500 mt-1">WebSockets for sub-100ms latency.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex items-center justify-center flex-shrink-0 text-[#7C5CFF]"><ShieldCheck size={20} /></div>
                      <div>
                        <div className="text-xs font-bold">Security Module</div>
                        <p className="text-xs text-gray-500 mt-1">Role-based access and audit logging.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex items-center justify-center flex-shrink-0 text-[#7C5CFF]"><Layout size={20} /></div>
                      <div>
                        <div className="text-xs font-bold">Modern UI</div>
                        <p className="text-xs text-gray-400 italic mt-1">React 19 with Motion animations.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Problem Solving Section */}
        <FeatureSection 
          label="Problem Solving"
          title="Solve complex scenarios from TS01 to TS15"
          description="Our engineers don't just code; they solve. Dive into real-world scenarios like role-based access control, security auditing, and high-concurrency dialer logic. Every line of code you write impacts user productivity."
          imageSide="right"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-16 bg-[#7C5CFF] p-3 flex flex-col gap-3">
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># scenario-testing</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-[#7C5CFF]/10 flex items-center justify-center text-[#7C5CFF]"><Users size={16} /></div>
                    <span className="text-xs font-bold">QA Engineer</span>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase text-gray-400">Scenario Backlog:</div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">TS01: Dialer High Concurrency</span>
                      <span className="font-bold text-[#7C5CFF]">Passed</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">TS08: Permission Escalation</span>
                      <span className="font-bold text-gray-400">Testing</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">TS15: Real-time Sync</span>
                      <span className="font-bold text-gray-400">Queued</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <div className="w-8 h-4 bg-green-100 rounded"></div>
                    <div className="w-8 h-4 bg-yellow-100 rounded"></div>
                    <div className="w-8 h-4 bg-blue-100 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Learning & Growth Section */}
        <FeatureSection 
          label="Learning & Growth"
          title="Master security and role-based modules"
          description="Master security features, role-based modules, and advanced data visualization. We provide the environment for you to grow from a specialist to a full-stack visionary while working on real-time notifications."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-32 bg-[#7C5CFF] p-4 flex flex-col gap-4">
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6 border-l border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># learning-path</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="w-full h-2 bg-gray-100 rounded"></div>
                      <div className="w-3/4 h-2 bg-gray-100 rounded"></div>
                      <div className="w-full h-2 bg-gray-100 rounded"></div>
                      <div className="w-1/2 h-2 bg-gray-100 rounded"></div>
                    </div>
                    <div className="border-l border-gray-100 pl-4 space-y-4">
                      <div className="text-[10px] font-bold">Growth Summary</div>
                      <div className="text-[10px] leading-relaxed">
                        <span className="mr-1">📚</span>
                        <span className="font-bold">Full-stack Mastery</span>
                        <p className="text-gray-400 mt-1">Mastering role-based modules and dashboard analytics.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#7C5CFF] rounded-sm"></div>
                        <span className="text-[10px] font-bold">Progress: 85%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        <RolesTable />
        <FAQ />
      </main>
    </div>
  );
}

