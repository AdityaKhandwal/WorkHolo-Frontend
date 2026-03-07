import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ChevronDown, 
  Search, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Mic, 
  Video, 
  Monitor,
  Play,
  X,
  Plus,
  Download,
  Check,
  Zap,
  Shield,
  Settings
} from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-[22px] font-bold text-[#1d1d1d] group-hover:text-brand transition-colors">
          {question}
        </span>
        <ChevronDown 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={24} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-[18px] text-gray-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function PlanComparison() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="pt-16 pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[14px] font-bold tracking-widest uppercase mb-6 block text-brand">PLAN COMPARISON</span>
            <h1 className="text-[54px] md:text-[64px] font-extrabold leading-[1.1] mb-8 tracking-tight">
              Choose the plan that's right for your team
            </h1>
            <p className="text-[20px] text-gray-600 mb-10 leading-relaxed max-w-[500px]">
             Compare our Free and Paid plans. Unlock advanced features, team management, and custom communication preferences as you grow.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-brand text-white rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-brand-hover transition-all">
                Get Started
              </button>
              <button className="px-8 py-4 border-2 border-brand text-brand rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-gray-50 transition-all">
                Talk to Sales
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/dialer-compare/800/600" 
              alt="Plan Comparison Illustration" 
              className="w-full h-auto rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            {/* Mock Illustration Elements */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center text-white">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="font-bold">Plan Upgraded</p>
                  <p className="text-sm text-gray-500">All features unlocked • Just now</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature 1: Basic vs Advanced Messaging */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="bg-brand/20 rounded-3xl aspect-square flex items-center justify-center p-12 relative overflow-hidden">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-[400px] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?u=jane" alt="User" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                  <span className="text-brand font-bold">Unlocking Paid Features...</span>
                </div>
                <button className="bg-brand text-white px-4 py-2 rounded-lg font-bold text-sm">Upgrade</button>
              </div>
              <div className="h-2 bg-brand/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand"
                  initial={{ width: 0 }}
                  whileInView={{ width: '80%' }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Basic vs. Advanced Messaging
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Our Free plan includes basic messaging for small teams. Upgrade to Paid to unlock organized channels and threaded conversations for better collaboration.
          </p>
          </div>
        </div>
      </section>

      {/* Feature 2: Team Management */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Team Management & Controls
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed mb-10">
             Paid plans offer robust team management tools. Control user roles, manage workspace settings, and ensure your data stays secure with advanced administrative controls.
            </p>
            <div className="border-t-2 border-brand pt-8">
              <div className="text-[72px] font-extrabold text-brand leading-none mb-2">100%</div>
              <p className="text-[18px] font-bold">visibility and control over team communication preferences</p>
              <p className="text-[12px] text-gray-400 mt-6">
                * Based on internal usage data comparing free vs paid workspace efficiency, October 2023.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 border-[12px] border-brand rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/dialer-mgmt/800/600" 
              alt="Management UI" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Communication Preferences */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="border-[12px] border-brand rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-white p-6">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-bold text-lg"># team-communication</span>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Plus size={16} /> <Mic size={16} /> <Video size={16} /> <Monitor size={16} />
                </div>
              </div>
              <div className="flex gap-4">
                <img src="https://i.pravatar.cc/100?u=fathima" alt="Fathima" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">Fathima</span>
                    <span className="text-xs text-gray-400">Status update • Just now</span>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white cursor-pointer">
                      <Play size={20} fill="white" />
                    </div>
                    <div className="flex-1 h-1 bg-gray-300 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-2/3 bg-brand rounded-full" />
                    </div>
                    <span className="text-sm font-bold">1x</span>
                  </div>
                  <p className="mt-4 text-sm text-gray-600">
                    Advanced communication preferences enabled. <span className="text-brand font-bold cursor-pointer">Configure settings</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Communication Preferences
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Customize how your team communicates. Paid users can set advanced notification preferences, custom statuses, and integrate with their favorite tools.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-32">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div>
            <blockquote className="text-[32px] md:text-[38px] font-light italic leading-tight mb-12 text-[#1d1d1d]">
             ‘Upgrading to the Paid plan was the best decision for our growing team. The advanced channels and team management features have completely transformed our workflow.’
            </blockquote>
            <div className="mb-8">
              <img 
                src="https://picsum.photos/seed/logo-dialer/200/50" 
                alt="Company Logo" 
                className="h-12 w-auto mb-6"
                referrerPolicy="no-referrer"
              />
              <p className="font-bold text-[18px]">Product Manager</p>
              <p className="text-gray-600">Growth & Operations Team</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-brand/10 rounded-full aspect-square w-full max-w-[500px] mx-auto flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Shield size={200} className="text-brand opacity-80" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-8">
          <h2 className="text-[44px] font-extrabold text-center mb-16 tracking-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-0">
            <FAQItem 
              question="What's included in the Free plan?"
              answer="The Free plan includes basic messaging, 1:1 calls, and limited file storage. It's perfect for small teams just getting started."
            />
            <FAQItem 
              question="How do I upgrade to a Paid plan?"
              answer="You can upgrade directly from your workspace settings. Choose the plan that fits your team size and needs, and unlock all features instantly." 
            />
            <FAQItem 
              question="What are the benefits of Paid channels?"
              answer="Paid channels allow for better organization, unlimited message history, and advanced guest access for external collaborators."
            />
            <FAQItem 
              question="Can I switch between plans?"
              answer="Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
            />
          </div>
        </div>
      </section>
      
    </div>
  );
}
