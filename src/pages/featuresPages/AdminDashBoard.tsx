import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { 
  ChevronDown, 
  Search, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Youtube, 
  Music2,
  ChevronRight,
  Plus,
  Play,
  X
} from 'lucide-react';

// --- Components ---//

const AccordionItem = ({ title, content }: { title: string, content: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-4"
      >
        <span className="text-[18px] font-bold text-[#1d1c1d]">{title}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={24} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-4 text-[#616061] leading-relaxed">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function AdminDashBoard() {
  const [activeTab, setActiveTab] = useState('Sales');

 const tabs = [
  { name: 'Create Channel', content: 'Admins can create dedicated channels for different teams to organize communication and collaboration.' },
  { name: 'Add Members', content: 'Admins can invite users into channels so team members can communicate and work together.' },
  { name: 'Remove Members', content: 'Admins can remove users from channels whenever access needs to be restricted.' },
  { name: 'Monitor Chats', content: 'Admins can view group chats and monitor conversations to maintain transparency and coordination.' }
];

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-b from-[#f4faff] to-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 text-center">
          <h5 className="text-[14px] font-bold tracking-[0.8px] text-[#1d1c1d] uppercase mb-6">Task Lists</h5>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] text-[#1d1c1d] mb-8 max-w-[900px] mx-auto">
           Create and manage team channels from the admin dashboard
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-10 max-w-[700px] mx-auto">
           Admins can create channels for teams, add members to collaborate, remove users when needed and monitor conversations to keep communication organized.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="w-full sm:w-auto px-8 py-4 bg-[#7C5CFF] text-white rounded-[4px] text-[14px] font-bold tracking-[0.8px] hover:bg-[#4a154b] transition-colors">GET STARTED</button>
            <button className="w-full sm:w-auto px-8 py-4 border-[1.5px] border-[#7C5CFF] text-[#7C5CFF] rounded-[4px] text-[14px] font-bold tracking-[0.8px] hover:border-[2.5px] transition-all">TALK TO SALES</button>
          </div>

          {/* Video Preview */}
          <div className="relative max-w-[1000px] mx-auto bg-[#e8d5e8] rounded-[24px] p-4 md:p-8 aspect-video flex items-center justify-center overflow-hidden group cursor-pointer">
            <img 
              src="https://picsum.photos/seed/slack-lists/1200/800" 
              alt="Admin channel management dashboard" 
              className="w-full h-full object-cover rounded-[12px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Play fill="#1d1c1d" size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1: Track projects */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
             <div className="relative bg-[#f4faff] rounded-[24px] p-8 aspect-square flex items-center justify-center overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/slack-track/800/800" 
                  alt="Create team channels"
                  className="w-full h-full object-cover rounded-[12px] shadow-lg"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <h2 className="text-[32px] md:text-[44px] font-black leading-[1.1] text-[#1d1c1d] mb-6">
              Create channels for every team
            </h2>
            <p className="text-[18px] text-[#1d1c1d] leading-relaxed mb-8">
             Admins can create dedicated channels for different teams such as sales, marketing or support so that conversations stay organized and easy to manage.
            </p>
            <a href="#" className="text-[18px] font-bold text-[#1264a3] hover:underline flex items-center gap-2">
             Learn how admins create team channels<ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Feature 2: Take on tasks */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-[32px] md:text-[44px] font-black leading-[1.1] text-[#1d1c1d] mb-6">
              Add and remove members easily
            </h2>
            <p className="text-[18px] text-[#1d1c1d] leading-relaxed mb-8">
             Admins can invite members into channels to start collaboration and remove members whenever access is no longer required.
            </p>
          </div>
          <div className="flex-1">
             <div className="relative bg-[#e7f4e4] rounded-[24px] p-8 aspect-square flex items-center justify-center overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/slack-tasks/800/800" 
                  alt="Take on tasks" 
                  className="w-full h-full object-cover rounded-[12px] shadow-lg"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Collect, automate */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 order-2 lg:order-1">
             <div className="relative bg-[#fff8e1] rounded-[24px] p-8 aspect-square flex items-center justify-center overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/slack-automate/800/800" 
                  alt="Monitor team conversations" 
                  className="w-full h-full object-cover rounded-[12px] shadow-lg"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <h2 className="text-[32px] md:text-[44px] font-black leading-[1.1] text-[#1d1c1d] mb-6">
              Collect, automate and triage requests
            </h2>
            <p className="text-[18px] text-[#1d1c1d] leading-relaxed mb-8">
              Admins can access team channel chats to monitor discussions, track activity and ensure smooth communication across teams.
            </p>
            <a href="#" className="text-[18px] font-bold text-[#1264a3] hover:underline flex items-center gap-2">
              See how admins monitor team channels<ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-[900px] mx-auto px-4 md:px-8">
          <div className="flex justify-center mb-10">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Freenow_logo.svg/2560px-Freenow_logo.svg.png" alt="FREENOW" className="h-8" referrerPolicy="no-referrer" />
          </div>
          <blockquote className="text-[28px] md:text-[36px] font-medium italic text-[#1d1c1d] leading-tight mb-10">
           'Channel management makes it easy for our admins to organize team communication and ensure that the right members are in the right conversations.'
          </blockquote>
          <div className="text-[18px]">
            <p className="font-bold text-[#1d1c1d]">System Administrator</p>
            <p className="text-[#616061]">Collaboration Platform Manager</p>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section className="py-24 bg-[#f4faff]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <h2 className="text-[32px] md:text-[44px] font-black text-center text-[#1d1c1d] mb-6">
            Channel management works for every team in your organization
          </h2>
          <p className="text-[18px] text-center text-[#1d1c1d] mb-16 max-w-[800px] mx-auto">
           Admins can organize teams into channels so members can communicate, collaborate and stay aligned in one place.
          </p>
          
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1 order-2 lg:order-1">
               <div className="bg-white rounded-[24px] p-6 shadow-xl aspect-video overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/slack-team-${activeTab.toLowerCase()}/1200/800`} 
                    alt={activeTab} 
                    className="w-full h-full object-cover rounded-[8px]"
                    referrerPolicy="no-referrer"
                  />
               </div>
            </div>
            <div className="w-full lg:w-[400px] order-1 lg:order-2">
              <div className="flex flex-col gap-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`text-left p-6 rounded-[12px] transition-all border-l-4 ${
                      activeTab === tab.name 
                        ? 'bg-white shadow-md border-[#7C5CFF]' 
                        : 'border-transparent hover:bg-white/50'
                    }`}
                  >
                    <h4 className="text-[18px] font-bold text-[#1d1c1d] mb-2">{tab.name}</h4>
                    {activeTab === tab.name && (
                      <p className="text-[#616061] leading-relaxed">{tab.content}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-4 md:px-8">
          <h2 className="text-[32px] md:text-[44px] font-black text-center text-[#1d1c1d] mb-16">
            Frequently asked questions
          </h2>
          <div className="space-y-2">
            <AccordionItem 
              title="Can admins create team channels?"
content="Yes, administrators can create channels for different teams or projects to keep conversations organized."
            />
            <AccordionItem 
              title="Can admins add members to channels?"
content="Admins can invite users to join channels so they can participate in group discussions and collaboration."
            />
            <AccordionItem 
             title="Can admins remove members from channels?"
content="Yes, administrators can remove members from channels whenever access needs to be restricted or when users leave a team."
            />
            <AccordionItem 
              title="Can admins view channel chats?"
content="Admins have the ability to access and monitor conversations within channels to ensure smooth communication."
            />
            <AccordionItem 
             title="Why is channel management important?"
content="Channel management keeps team communication structured, prevents clutter and ensures the right members are collaborating in the right space."
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-[#4a154b] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[100px]"></div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-[36px] md:text-[56px] font-black text-white mb-10">
            Manage team communication with powerful channel controls
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#4a154b] rounded-[4px] text-[14px] font-bold tracking-[0.8px] hover:bg-gray-100 transition-colors uppercase">GET STARTED</button>
            <button className="w-full sm:w-auto px-8 py-4 border-[1.5px] border-white text-white rounded-[4px] text-[14px] font-bold tracking-[0.8px] hover:border-[2.5px] transition-all uppercase">TALK TO SALES</button>
          </div>
        </div>
        {/* Curved top shape */}
        <div className="absolute top-0 left-0 w-full h-24 bg-white" style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}></div>
      </section>
    </div>
  );
}
