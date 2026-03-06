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

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-[#7C5CFF] rounded-lg flex items-center justify-center">
      <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
    </div>
    <span className="text-2xl font-black tracking-tighter">Workholo</span>
  </div>
);




const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
            Audit logs and workspace activity tracking
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            Gain full visibility into your workspace with comprehensive audit logs. Track every action, from user logins to permission changes, in real-time.
          </p>
          <div className="space-y-4">
            <p className="font-bold text-sm uppercase tracking-widest text-gray-500">Monitor your workspace security by:</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">TRACKING LOGINS</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">MONITORING CHANGES</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">SECURITY COMPLIANCE</span>
              </div>
            </div>
          </div>
          <button className="px-10 py-4 text-sm font-bold text-black border-2 border-black rounded-md hover:bg-gray-50 transition-colors uppercase tracking-widest">
            View Audit Logs
          </button>
        </div>
        <div className="relative">
          <div className="bg-[#4a154b] rounded-2xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="ml-4 text-white/50 text-xs font-mono"># security-audit</div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-red-400 flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">System Alert</span>
                    <span className="text-white/40 text-xs">10:42 AM</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">New administrative login detected from IP 192.168.1.1 👇</p>
                  <div className="mt-3 bg-white rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white">
                        <Check size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Verify login</div>
                        <div className="text-[10px] text-gray-400">Security</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4">
                <div className="w-10 h-10 rounded-lg bg-blue-200 flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Security Bot</span>
                    <span className="text-white/40 text-xs">10:45 AM</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Audit log entry created for permission update.</p>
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

const StarterKit = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 0, title: "Security audit starter kit", description: "Essentials for keeping your workspace secure." },
    { id: 1, title: "Activity tracking dashboard", description: "Organize and prioritize activity logs and requests efficiently" },
    { id: 2, title: "Compliance report generator", description: "Essentials for maintaining regulatory compliance." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">Simplify workspace auditing</h2>
      <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed">
        Use predefined audit templates to quickly monitor activities, track changes, and generate compliance reports.
      </p>
      
      <div className="grid lg:grid-cols-2 gap-12 items-start text-left">
        <div className="bg-[#f4ede4] rounded-3xl p-8 lg:p-12 shadow-inner">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-bold text-gray-400"># activity-</div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-2">Activity tracker</h3>
              <p className="text-sm text-gray-400">Describe how your team plans to use this list</p>
            </div>
            <div className="p-6">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-50">
                    <th className="pb-3 font-medium">Event</th>
                    <th className="pb-3 font-medium">User</th>
                    <th className="pb-3 font-medium">Action</th>
                    <th className="pb-3 font-medium">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="group">
                    <td className="py-4 font-bold">Unauthorized login</td>
                    <td className="py-4 text-gray-500">Failed login attempt from unknown IP</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full font-bold text-[10px]">🚨 Security</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full font-bold text-[10px]">High</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Permission change</td>
                    <td className="py-4 text-gray-500">Admin role assigned to user 'John'</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-600 rounded-full font-bold text-[10px]">⚙️ Config</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full font-bold text-[10px]">Medium</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Workspace created</td>
                    <td className="py-4 text-gray-500">New workspace 'Audit-Logs-2026' initialized</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full font-bold text-[10px]">📁 System</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full font-bold text-[10px]">Low</span>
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
                <button className="flex items-center gap-2 text-blue-600 font-bold hover:underline">
                  See template <ArrowRight size={16} />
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
    { q: "What are audit logs?", a: "Audit logs are chronological records of activities that provide documentary evidence of the sequence of activities that have affected at any time a specific operation, procedure, or event." },
    { q: "How long are logs stored?", a: "Workspace activity logs are stored for up to 365 days by default, depending on your enterprise plan and compliance requirements." },
    { q: "Who can access audit logs?", a: "Access to audit logs is restricted to workspace owners and designated security administrators to ensure data privacy and integrity." },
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

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-100">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-20">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <div className="w-10 h-10 bg-[#7C5CFF] rounded-xl flex items-center justify-center mb-6">
            <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45"></div>
          </div>
        </div>
        <div>
          <h5 className="font-black text-sm uppercase tracking-widest mb-6">Product</h5>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-[#7C5CFF] cursor-pointer">Watch demo</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Pricing</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Paid vs Free</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Accessibility</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Featured releases</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Change log</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Status</li>
          </ul>
        </div>
        <div>
          <h5 className="font-black text-sm uppercase tracking-widest mb-6">Features</h5>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-[#7C5CFF] cursor-pointer">Channels</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Workholo Connect</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Workflow Builder</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Messaging</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Huddles</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Canvas</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Lists</li>
          </ul>
        </div>
        <div>
          <h5 className="font-black text-sm uppercase tracking-widest mb-6">Solutions</h5>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-[#7C5CFF] cursor-pointer">Engineering</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">IT</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Customer service</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Sales</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Project management</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Marketing</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Security</li>
          </ul>
        </div>
        <div>
          <h5 className="font-black text-sm uppercase tracking-widest mb-6">Resources</h5>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-[#7C5CFF] cursor-pointer">Help Centre</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">What's new</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Resources library</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Workholo blog</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Community</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Customer stories</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Events</li>
          </ul>
        </div>
        <div>
          <h5 className="font-black text-sm uppercase tracking-widest mb-6">Company</h5>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li className="hover:text-[#7C5CFF] cursor-pointer">About us</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">News</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Media kit</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Brand centre</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Careers</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Workholo shop</li>
            <li className="hover:text-[#7C5CFF] cursor-pointer">Engineering blog</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-xs font-bold">
          <div className="flex items-center gap-2 cursor-pointer hover:text-[#7C5CFF]">
            <Globe size={14} />
            <span>Change region</span>
          </div>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Status</span>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Privacy</span>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Terms</span>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Your privacy choices</span>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Cookie preferences</span>
          <span className="text-gray-400 hover:text-[#7C5CFF] cursor-pointer">Contact us</span>
        </div>
        <div className="flex items-center gap-6 text-gray-700">
          <Linkedin size={20} className="cursor-pointer hover:text-[#7C5CFF]" />
          <Instagram size={20} className="cursor-pointer hover:text-[#7C5CFF]" />
          <Facebook size={20} className="cursor-pointer hover:text-[#7C5CFF]" />
          <Twitter size={20} className="cursor-pointer hover:text-[#7C5CFF]" />
          <Youtube size={20} className="cursor-pointer hover:text-[#7C5CFF]" />
        </div>
      </div>
      
      <div className="mt-10 text-[10px] text-gray-400 text-center md:text-left">
        ©2026 Workholo Technologies, LLC, a Salesforce company. All rights reserved. Various trademarks held by their respective owners.
      </div>
    </footer>
  );
};

// --- Main App ---

export default function AuditLogs() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
      
      <main>
        <Hero />
        
        {/* Activity Tracking Section */}
        <FeatureSection 
          label="Activity Tracking"
          title="Monitor workspace events in real-time"
          description="Stay informed about every significant event in your workspace. Our real-time activity feed provides a detailed stream of user actions, ensuring nothing goes unnoticed."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-24 bg-[#4a154b] p-4 flex flex-col gap-4">
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># activity-feed</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-blue-100 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Admin</div>
                        <p className="text-xs text-gray-500 mt-1">User joined #finance-private.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-purple-100 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Manager</div>
                        <p className="text-xs text-gray-500 mt-1">Updated access policy for #hr-records</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-orange-100 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">System</div>
                        <p className="text-xs text-gray-400 italic mt-1">Security scan completed successfully</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Audit Logs Section */}
        <FeatureSection 
          label="Audit Logs"
          title="Maintain a secure record of all changes"
          description="Generate detailed audit logs for compliance and security reviews. Track who changed what and when, providing a clear trail for accountability and troubleshooting."
          imageSide="right"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-16 bg-[#4a154b] p-3 flex flex-col gap-3">
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                  <div className="w-full aspect-square bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># audit-logs</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-purple-100"></div>
                    <span className="text-xs font-bold">Security Admin</span>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase text-gray-400">Recent Events:</div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">09:00: User Login (Admin)</span>
                      <span className="font-bold">Logged</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">10:30: File Deleted (Manager)</span>
                      <span className="font-bold text-gray-400">Flagged</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">11:45: Role Updated (System)</span>
                      <span className="font-bold text-gray-400">Verified</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <div className="w-8 h-4 bg-green-100 rounded"></div>
                    <div className="w-8 h-4 bg-red-100 rounded"></div>
                    <div className="w-8 h-4 bg-blue-100 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Compliance Section */}
        <FeatureSection 
          label="Compliance"
          title="Ensure regulatory compliance with ease"
          description="Our audit logging system is designed to meet strict regulatory requirements. Export logs for external audits and maintain a tamper-proof history of your workspace activity."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-32 bg-[#4a154b] p-4 flex flex-col gap-4">
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                  <div className="w-full h-8 bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 p-6 border-l border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># compliance-dashboard</div>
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
                      <div className="text-[10px] font-bold">Audit Summary</div>
                      <div className="text-[10px] leading-relaxed">
                        <span className="mr-1">🛡️</span>
                        <span className="font-bold">Welcome to Audit Summary</span>
                        <p className="text-gray-400 mt-1">This report provides a high-level overview of security events.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-400 rounded-sm"></div>
                        <span className="text-[10px] font-bold">Critical Events</span>
                      </div>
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
