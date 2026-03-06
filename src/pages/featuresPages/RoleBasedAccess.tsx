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
  Download
} from 'lucide-react';

// --- Components ---



const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-[22px] font-bold text-[#1d1d1d] group-hover:text-slack-purple transition-colors">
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

// --- Main App ---

export default function RoleBasedAccess() {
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
            <span className="text-[14px] font-bold tracking-widest uppercase mb-6 block">ROLE BASED ACCESS CONTROL</span>
            <h1 className="text-[54px] md:text-[64px] font-extrabold leading-[1.1] mb-8 tracking-tight">
              Control user access with role-based permissions
            </h1>
            <p className="text-[20px] text-gray-600 mb-10 leading-relaxed max-w-[500px]">
             Manage user permissions across your system. Owners and administrators can grant or restrict access for any team member instantly.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-slack-purple text-white rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-slack-purple-hover transition-all">
                Get Started
              </button>
              <button className="px-8 py-4 border-2 border-slack-purple text-slack-purple rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-gray-50 transition-all">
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
              src="https://picsum.photos/seed/slack-hero/800/600" 
              alt="Slack Clips Illustration" 
              className="w-full h-auto rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            {/* Mock Illustration Elements */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slack-yellow rounded-full flex items-center justify-center text-white">
                  <Video size={24} />
                </div>
                <div>
                  <p className="font-bold">Permission updated by Admin</p>
                  <p className="text-sm text-gray-500">Access modified • Just now</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature 1: Just press record */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="bg-[#2d8c8c] rounded-3xl aspect-square flex items-center justify-center p-12 relative overflow-hidden">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-[400px] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?u=jane" alt="User" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                  <span className="text-white font-bold">Updating permissions...</span>
                </div>
                <button className="bg-slack-red text-white px-4 py-2 rounded-lg font-bold text-sm">Save</button>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  whileInView={{ width: '60%' }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Just press record
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Admins and owners can instantly grant permissions to team members, allowing them to access features, manage resources, or collaborate with the team securely.
          </p>
          </div>
        </div>
      </section>

      {/* Feature 2: Sync on any schedule */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Sync on any schedule
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed mb-10">
             Owners and administrators can control who can access specific tools, dashboards, and data. Permissions can be changed anytime to maintain security.
            </p>
            <div className="border-t-2 border-slack-purple pt-8">
              <div className="text-[72px] font-extrabold text-slack-purple leading-none mb-2">100%</div>
              <p className="text-[18px] font-bold">control over user access using role-based permissions</p>
              <p className="text-[12px] text-gray-400 mt-6">
                * FY24 Customer Tracking Survey, Slack from Salesforce, responses from 46 Slack users, October 2023.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 border-[12px] border-slack-blue rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/slack-sync/800/600" 
              alt="Schedule UI" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Play 'em your way */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="border-[12px] border-slack-yellow rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-white p-6">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-bold text-lg"># team-permissions</span>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Plus size={16} /> <Mic size={16} /> <Video size={16} /> <Monitor size={16} />
                </div>
              </div>
              <div className="flex gap-4">
                <img src="https://i.pravatar.cc/100?u=fathima" alt="Fathima" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">Fathima</span>
                    <span className="text-xs text-gray-400">Role update • Just now</span>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 bg-slack-purple rounded-full flex items-center justify-center text-white cursor-pointer">
                      <Play size={20} fill="white" />
                    </div>
                    <div className="flex-1 h-1 bg-gray-300 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-1/3 bg-slack-purple rounded-full" />
                    </div>
                    <span className="text-sm font-bold">1x</span>
                  </div>
                  <p className="mt-4 text-sm text-gray-600">
                    Admin has updated access permissions for the marketing team members. <span className="text-slack-blue font-bold cursor-pointer">View permission details</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Play 'em your way
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
             Assign roles like Owner, Admin, or Member to control what each user can see and do inside your platform.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-32">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div>
            <blockquote className="text-[32px] md:text-[38px] font-light italic leading-tight mb-12 text-[#1d1d1d]">
             ‘Our role-based permission system ensures that only the right people have access to critical tools and information across the organization.’
            </blockquote>
            <div className="mb-8">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ocado_Group_logo.svg/1200px-Ocado_Group_logo.svg.png" 
                alt="Ocado Group" 
                className="h-12 w-auto mb-6"
                referrerPolicy="no-referrer"
              />
              <p className="font-bold text-[18px]">System Administrator</p>
              <p className="text-gray-600">Security & Access Management Team</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-[#f4ede4] rounded-full aspect-square w-full max-w-[500px] mx-auto flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ rotate: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/3074/3074767.png" 
                  alt="Clapperboard" 
                  className="w-64 h-64"
                  referrerPolicy="no-referrer"
                />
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
              question="What are role-based permissions?"
answer="Role-based permissions allow administrators to define what actions users can perform based on their assigned roles such as Owner, Admin, or Member."
            />
            <FAQItem 
             question="Who can manage user permissions?"
answer="Only users with Owner or Admin roles can grant, modify, or restrict access permissions for other members in the system." />
            <FAQItem 
              question="Can permissions be updated anytime?"
answer="Yes, administrators can update permissions anytime to adapt to organizational changes or maintain security."
            />
            <FAQItem 
              question="Why is role-based access important?"
answer="Role-based access ensures that users only access the features and data necessary for their responsibilities, improving both security and productivity."
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      
    </div>
  );
}
