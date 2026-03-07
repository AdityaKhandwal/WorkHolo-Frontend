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
  ArrowRight
} from 'lucide-react';

// --- Components ---


const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
            Premium Dialer for Modern Teams
          </h1>
          <div className="space-y-2">
            <p className="text-4xl font-black text-[#7C5CFF]">₹149 / user / month</p>
            <p className="text-lg text-gray-500 font-bold">Minimum 10 users per workspace</p>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            Empower your team with a secure, high-performance dialer. Built for scale, security, and seamless collaboration.
          </p>
          <div className="space-y-4">
            <p className="font-bold text-sm uppercase tracking-widest text-gray-500">Everything you need to scale:</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5 uppercase">Unlimited Messaging</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5 uppercase">Secure Workspace</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5 uppercase">Admin Control</span>
              </div>
            </div>
          </div>
          <button className="px-10 py-4 text-sm font-bold text-white bg-[#7C5CFF] border-2 border-[#7C5CFF] rounded-md hover:bg-[#6a4ee6] transition-colors uppercase tracking-widest">
            Start Your Trial
          </button>
        </div>
        <div className="relative">
          <div className="bg-[#7C5CFF] rounded-2xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/30"></div>
                <div className="w-3 h-3 rounded-full bg-white/30"></div>
                <div className="w-3 h-3 rounded-full bg-white/30"></div>
              </div>
              <div className="ml-4 text-white/50 text-xs font-mono"># dialer-active</div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Active Call</span>
                    <span className="text-white/40 text-xs">Connected</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Secure line established. Encryption active. 👇</p>
                  <div className="mt-3 bg-white rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white">
                        <Check size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-black">Verified Connection</div>
                        <div className="text-[10px] text-gray-400">Secure</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Workspace Bot</span>
                    <span className="text-white/40 text-xs">Just now</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">All systems operational. Unlimited messaging enabled.</p>
                  <div className="mt-2 flex gap-2">
                    <div className="bg-white/10 px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                      🛡️ <span className="text-[10px]">1</span>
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
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#7C5CFF]">{label}</p>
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

const StarterKit = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 0, title: "Unlimited Channels & Search", description: "Access every conversation and file without limits." },
    { id: 1, title: "Full Admin Chat Control", description: "Manage your workspace with granular role-based access." },
    { id: 2, title: "100 GB Organization Storage", description: "Store all your media and files securely in one place." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">Built for Secure Collaboration</h2>
      <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed">
        Everything you need to manage a high-performing team in a single, secure workspace.
      </p>
      
      <div className="grid lg:grid-cols-2 gap-12 items-start text-left">
        <div className="bg-[#7C5CFF]/5 rounded-3xl p-8 lg:p-12 shadow-inner">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-bold text-[#7C5CFF]"># workspace-settings</div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-[#7C5CFF]/10"></div>
                  <div className="w-6 h-6 rounded bg-[#7C5CFF]/10"></div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-2">Admin Dashboard</h3>
              <p className="text-sm text-gray-400">Manage users and permissions</p>
            </div>
            <div className="p-6">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-50">
                    <th className="pb-3 font-medium">Feature</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Access</th>
                    <th className="pb-3 font-medium">Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="group">
                    <td className="py-4 font-bold">Unlimited Messaging</td>
                    <td className="py-4 text-gray-500 text-green-500 font-bold">Active</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">All Users</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full font-bold text-[10px]">None</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">File Sharing</td>
                    <td className="py-4 text-gray-500 text-green-500 font-bold">Active</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">All Users</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full font-bold text-[10px]">100 GB</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Admin Control</td>
                    <td className="py-4 text-gray-500 text-green-500 font-bold">Active</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-black text-white rounded-full font-bold text-[10px]">Admins Only</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full font-bold text-[10px]">Full</span>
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
                ? 'border-[#7C5CFF] bg-white shadow-lg' 
                : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <h4 className="text-xl font-black mb-2">{tab.title}</h4>
              <p className="text-gray-600 mb-4">{tab.description}</p>
              {activeTab === tab.id && (
                <button className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
                  Learn more <ArrowRight size={16} />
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
    { q: "What is included in the ₹149 plan?", a: "The plan includes unlimited channels, messaging, search, 100 GB storage, file sharing, full admin control, and secure workspace features." },
    { q: "Is there a minimum user requirement?", a: "Yes, there is a minimum requirement of 10 users per workspace for this plan." },
    { q: "How secure is the dialer?", a: "Our dialer uses end-to-end encryption and role-based access control to ensure all communications remain private and secure." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-16 tracking-tight">Frequently asked questions</h2>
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

export default function PriceAndSharing() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
      
      <main>
        <Hero />
        
        {/* Features Section */}
        <FeatureSection 
          label="Unlimited Communication"
          title="Unlimited Channels & Messaging"
          description="Break down silos with unlimited channels for every project, topic, or team. Message without limits and keep everyone in the loop with real-time sync across all devices."
          imageSide="left"
          mockup={
            <div className="bg-[#7C5CFF]/5 rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-24 bg-[#7C5CFF] p-4 flex flex-col gap-4">
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold text-[#7C5CFF]"># general-chat</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Team Lead</div>
                        <p className="text-xs text-gray-500 mt-1">Unlimited messaging is live!</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Manager</div>
                        <p className="text-xs text-gray-500 mt-1">Search through all history instantly.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Storage Section */}
        <FeatureSection 
          label="Organization Storage"
          title="100 GB File & Media Sharing"
          description="Store and share your important documents, images, and videos with 100 GB of secure organization storage. Everything is indexed and searchable for quick access."
          imageSide="right"
          mockup={
            <div className="bg-[#7C5CFF]/5 rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-16 bg-[#7C5CFF] p-3 flex flex-col gap-3">
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold text-[#7C5CFF]"># storage-vault</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase text-gray-400">Storage Usage:</div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-[#7C5CFF]"></div>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">33 GB of 100 GB used</span>
                      <span className="font-bold text-[#7C5CFF]">Secure</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Security Section */}
        <FeatureSection 
          label="Security & Control"
          title="Full Admin Control & Role-Based Access"
          description="Maintain complete control over your workspace with advanced administrative tools. Define roles, manage permissions, and ensure your data stays within the secure workspace."
          imageSide="left"
          mockup={
            <div className="bg-[#7C5CFF]/5 rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-32 bg-[#7C5CFF] p-4 flex flex-col gap-4">
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6 border-l border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold text-[#7C5CFF]"># security-settings</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-[#7C5CFF] rounded-full"></div>
                      <span className="text-[10px] font-bold">Role-Based Access Enabled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-[#7C5CFF] rounded-full"></div>
                      <span className="text-[10px] font-bold">Admin Chat Control Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-[#7C5CFF] rounded-full"></div>
                      <span className="text-[10px] font-bold">Secure Workspace Locked</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        <StarterKit />
        <FAQ />
      </main>
    </div>
  );
}
