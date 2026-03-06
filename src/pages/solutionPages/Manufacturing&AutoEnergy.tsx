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
            Streamline your manufacturing communication
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            Connect your shop floor to the front office. Manage vendor relations, logistics, and client follow-ups in one centralized platform.
          </p>
          <div className="space-y-4">
            <p className="font-bold text-sm uppercase tracking-widest text-gray-500">Optimize your production cycle by:</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">VENDOR SYNC</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">LOGISTICS TRACK</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full flex items-center justify-center">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-bold text-sm border-b-2 border-black pb-0.5">CLIENT FOLLOW-UP</span>
              </div>
            </div>
          </div>
          <button className="px-10 py-4 text-sm font-bold text-black border-2 border-black rounded-md hover:bg-gray-50 transition-colors uppercase tracking-widest">
            Start Manufacturing
          </button>
        </div>
        <div className="relative">
          <div className="bg-[#7C5CFF] rounded-2xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#7C5CFF]"></div>
                <div className="w-3 h-3 rounded-full bg-[#7C5CFF]"></div>
                <div className="w-3 h-3 rounded-full bg-[#7C5CFF]"></div>
              </div>
              <div className="ml-4 text-white/50 text-xs font-mono"># production-line-A</div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white/10 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-[#7C5CFF] flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Floor Manager</span>
                    <span className="text-white/40 text-xs">10:42 AM</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Batch #402 ready for quality inspection. Logistics team notified. 👇</p>
                  <div className="mt-3 bg-white rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#7C5CFF] rounded flex items-center justify-center text-white">
                        <Check size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-bold">Approve Batch</div>
                        <div className="text-[10px] text-gray-400">Quality Control</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4">
                <div className="w-10 h-10 rounded-lg bg-[#7C5CFF]/20 flex-shrink-0"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">Logistics Bot</span>
                    <span className="text-white/40 text-xs">10:45 AM</span>
                  </div>
                  <p className="text-white/80 text-sm mt-1">Pickup scheduled with Vendor X for 2:00 PM tomorrow.</p>
                  <div className="mt-2 flex gap-2">
                    <div className="bg-white/10 px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                      📦 <span className="text-[10px]">1</span>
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
    { id: 0, title: "Call recording", description: "Capture every detail from shop floor discussions and client calls." },
    { id: 1, title: "Team collaboration", description: "Sync your engineering, production, and sales teams in one place." },
    { id: 2, title: "Bulk calling", description: "Reach all your vendors or clients instantly with automated notifications." },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">Powerful features for modern manufacturing</h2>
      <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed">
        Optimize your production workflow with tools built specifically for industrial communication and team coordination.
      </p>
      
      <div className="grid lg:grid-cols-2 gap-12 items-start text-left">
        <div className="bg-[#f4ede4] rounded-3xl p-8 lg:p-12 shadow-inner">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-bold text-gray-400"># production-</div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                  <div className="w-6 h-6 rounded bg-gray-100"></div>
                </div>
              </div>
              <h3 className="text-2xl font-black mb-2">Production Tracker</h3>
              <p className="text-sm text-gray-400">Real-time status of your manufacturing orders</p>
            </div>
            <div className="p-6">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-50">
                    <th className="pb-3 font-medium">Order</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="group">
                    <td className="py-4 font-bold">Steel Plates #99</td>
                    <td className="py-4 text-gray-500">Awaiting raw materials</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">🏗️ Vendor</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">High</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Engine Blocks #12</td>
                    <td className="py-4 text-gray-500">In Assembly</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">⚙️ Floor</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">Medium</span>
                    </td>
                  </tr>
                  <tr className="group">
                    <td className="py-4 font-bold">Custom Gears #05</td>
                    <td className="py-4 text-gray-500">Shipped to Client</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">🚚 Logistics</span>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-[#7C5CFF]/10 text-[#7C5CFF] rounded-full font-bold text-[10px]">Low</span>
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
                  Explore feature <ArrowRight size={16} />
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
    { q: "How does call recording help?", a: "Call recording ensures that every instruction from the shop floor or client request is captured accurately for quality assurance and training." },
    { q: "Can we collaborate across sites?", a: "Yes, our platform supports multi-site collaboration, allowing teams in different factories or offices to stay synced in real-time." },
    { q: "What is bulk calling used for?", a: "Bulk calling allows you to quickly notify all vendors or clients about production updates or emergency shifts with a single action." },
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

export default function Manufacturing() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
     
      <main>
        <Hero />
        
        {/* Vendor Communication Section */}
        <FeatureSection 
          label="Vendor Communication"
          title="Seamless coordination with your suppliers"
          description="Keep track of raw material orders, delivery schedules, and quality checks. Ensure your supply chain never misses a beat with centralized vendor management."
          imageSide="left"
          mockup={
            <div className="bg-[#f4ede4] rounded-3xl p-12 shadow-inner">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex">
                <div className="w-24 bg-[#7C5CFF] p-4 flex flex-col gap-4">
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                  <div className="w-full aspect-square bg-white/20 rounded-lg"></div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold"># vendor-sync</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Steel Supplier</div>
                        <p className="text-xs text-gray-500 mt-1">Invoice #882 uploaded for review.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">Logistics Lead</div>
                        <p className="text-xs text-gray-500 mt-1">Updated delivery window for Batch A.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded bg-[#7C5CFF]/10 flex-shrink-0"></div>
                      <div>
                        <div className="text-xs font-bold">System</div>
                        <p className="text-xs text-gray-400 italic mt-1">Inventory alert: Low stock on copper wire</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Logistics Coordination Section */}
        <FeatureSection 
          label="Logistics Coordination"
          title="Precision tracking for every shipment"
          description="From factory gate to client doorstep, monitor every logistics milestone. Real-time updates on freight status and delivery timelines ensure transparency across the board."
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
                    <div className="text-sm font-bold"># logistics-track</div>
                    <div className="w-6 h-6 rounded bg-gray-100"></div>
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-[#7C5CFF]/10"></div>
                    <span className="text-xs font-bold">Freight Manager</span>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase text-gray-400">Active Shipments:</div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">09:00: Truck #40 departed factory</span>
                      <span className="font-bold">In Transit</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">10:30: Customs cleared (Port B)</span>
                      <span className="font-bold text-gray-400">Cleared</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">11:45: Delivery confirmed (Client Z)</span>
                      <span className="font-bold text-[#7C5CFF]">Delivered</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <div className="w-8 h-4 bg-[#7C5CFF]/10 rounded"></div>
                    <div className="w-8 h-4 bg-[#7C5CFF]/10 rounded"></div>
                    <div className="w-8 h-4 bg-[#7C5CFF]/10 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          }
        />
        
        {/* Client Follow-ups Section */}
        <FeatureSection 
          label="Client Follow-ups"
          title="Build stronger relationships with your clients"
          description="Automate status updates and follow-up communications. Keep your clients informed about production progress and delivery estimates with professional, timely notifications."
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
                    <div className="text-sm font-bold"># client-updates</div>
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
                      <div className="text-[10px] font-bold">Order Status</div>
                      <div className="text-[10px] leading-relaxed">
                        <span className="mr-1">🏭</span>
                        <span className="font-bold">Production Update</span>
                        <p className="text-gray-400 mt-1">Your order #1029 is currently in the assembly phase.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#7C5CFF] rounded-sm"></div>
                        <span className="text-[10px] font-bold">On Schedule</span>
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
