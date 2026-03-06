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
  ArrowRight,
  Lock,
  Sparkles,
  ListFilter,
  Download,
  Plus,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-[18px] md:text-[22px] font-bold text-[#1d1d1d]">{question}</span>
        <ChevronDown 
          size={24} 
          className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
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
            <div className="pb-6 text-[16px] text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FeatureSection = ({ 
  label, 
  title, 
  description, 
  linkText, 
  imageSrc, 
  reverse = false,
  badge,
  bgColor = "bg-white"
}: { 
  label?: string, 
  title: string, 
  description: string, 
  linkText?: string, 
  imageSrc: string, 
  reverse?: boolean,
  badge?: string,
  bgColor?: string
}) => {
  return (
    <section className={`py-16 md:py-24 ${bgColor}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-8 flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-20`}>
        <div className="flex-1 space-y-6">
          {badge && (
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#00a1e0] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                {badge}
              </span>
            </div>
          )}
          {label && <p className="text-[14px] font-bold text-[#1d1d1d] uppercase tracking-widest">{label}</p>}
          <h2 className="text-[32px] md:text-[48px] font-bold leading-[1.1] text-[#1d1d1d]">
            {title}
          </h2>
          <p className="text-[18px] text-[#1d1d1d] leading-relaxed">
            {description}
          </p>
          {linkText && (
            <button className="flex items-center gap-2 text-[#1264a3] font-bold hover:underline group">
              {linkText} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
        <div className="flex-1 w-full">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-100">
            <img 
              src={imageSrc} 
              alt={title} 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Channels() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1d1d]">

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-48 pb-32 md:pb-48 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <p className="text-[14px] font-bold uppercase tracking-widest">Workspace Management</p>
          <h1 className="text-[48px] md:text-[80px] font-bold leading-[1] tracking-tight text-[#1d1d1d]">
            Structure your workspace with <span className="text-[#007a5a]">custom channels.</span>
          </h1>
          <p className="text-[18px] md:text-[22px] text-[#1d1d1d] max-w-2xl mx-auto leading-relaxed">
            Owners and admins can build a structured environment by creating dedicated channels for every team and project, ensuring everyone is in the right place for the right conversation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="w-full sm:w-auto px-10 py-5 bg-[#7C5CFF] text-white rounded-md text-[14px] font-bold hover:bg-[#7C5CFF] uppercase tracking-wider">
              Create Channel
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border-2 border-[#7C5CFF] text-[#7C5CFF] rounded-md text-[14px] font-bold hover:bg-gray-50 uppercase tracking-wider">
              Admin Dashboard
            </button>
          </div>
        </div>
        {/* Subtle mint curve at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-[#f4ede4] -z-10 rounded-t-[100%] scale-x-150 opacity-30"></div>
      </section>

      {/* Feature 1 */}
      <FeatureSection 
        label="Organization"
        title="Organize your team by specific interests and projects."
        description="Admins can create multiple channels and assign team members to them, ensuring everyone is in the right place for the right conversation. No more cluttered inboxes or missed updates."
        imageSrc="https://picsum.photos/seed/slack-ui-1/1200/800"
        reverse={true}
      />

      {/* Admin Controls */}
      <FeatureSection 
        badge="ADMIN CONTROLS"
        title="Admin-controlled access for seamless team integration."
        description="Manage who joins which channel. Admins have full control over channel creation and team assignments to keep conversations focused and secure. Set permissions and manage roles with ease."
        linkText="Explore admin settings"
        imageSrc="https://picsum.photos/seed/slack-salesforce/1200/800"
        bgColor="bg-gray-50"
      />

      {/* Smart Updates */}
      <FeatureSection 
        label="SMART UPDATES"
        title="Keep every channel member aligned with smart updates."
        description="Even with multiple channels, staying updated is easy. Members get structured summaries of conversations they might have missed, ensuring no one falls behind on project progress."
        linkText="Learn about AI summaries"
        imageSrc="https://picsum.photos/seed/slack-ai/1200/800"
        reverse={true}
      />

      {/* External Collaboration */}
      <FeatureSection 
        label="EXTERNAL COLLABORATION"
        title="Extend your structure to partners and clients."
        description="Admins can safely add external teams to specific channels, maintaining the same structured approach for cross-company collaboration without compromising security."
        linkText="Manage external access"
        imageSrc="https://picsum.photos/seed/slack-connect/1200/800"
      />

      {/* Automated Support */}
      <FeatureSection 
        badge="AUTOMATED SUPPORT"
        title="Automated support for structured team growth."
        description="Help new members get up to speed in any channel. Admins can deploy automated experts to answer FAQs and guide team members, ensuring a smooth onboarding experience for everyone."
        linkText="See automation in action"
        imageSrc="https://picsum.photos/seed/slack-agent/1200/800"
        reverse={true}
        bgColor="bg-gray-50"
      />

      {/* Structured. Secure. Scalable. */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1d1d1d]">Structured. Secure. Scalable.</h2>
            <p className="text-[18px] md:text-[22px] text-[#1d1d1d] max-w-3xl mx-auto">
              Whether you're managing a small team or a global enterprise, our channel structure keeps you organized.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <Lock size={32} className="text-[#1d1d1d]" />
              </div>
              <h3 className="text-[18px] font-bold">Granular Access Control</h3>
              <p className="text-[16px] text-[#1d1d1d] leading-relaxed">
                Admins can set precise permissions for each channel, ensuring sensitive information stays with the right people.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <Globe size={32} className="text-[#1d1d1d]" />
              </div>
              <h3 className="text-[18px] font-bold">Global Team Alignment</h3>
              <p className="text-[16px] text-[#1d1d1d] leading-relaxed">
                Create channels for different regions and time zones, keeping global teams connected and structured.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <ListFilter size={32} className="text-[#1d1d1d]" />
              </div>
              <h3 className="text-[18px] font-bold">Structured Search</h3>
              <p className="text-[16px] text-[#1d1d1d] leading-relaxed">
                Find exactly what you need with channel-specific search filters, making institutional knowledge easy to access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-[32px] md:text-[48px] font-bold text-[#1d1d1d] mb-12 text-center">Frequently asked questions</h2>
          <div className="space-y-0">
            <FAQItem 
              question="Who can create channels in the workspace?" 
              answer="By default, workspace owners and admins have the authority to create channels. They can also grant this permission to specific team members as needed."
            />
            <FAQItem 
              question="How do I add team members to a specific channel?" 
              answer="Admins can add members manually via the channel settings or send invite links. For larger teams, you can sync with your directory service to automate assignments."
            />
            <FAQItem 
              question="Can I create private channels for sensitive projects?" 
              answer="Yes, admins can create private channels that are only visible to invited members, ensuring complete confidentiality for sensitive discussions."
            />
            <FAQItem 
              question="How many channels can I create?" 
              answer="There is no limit to the number of channels you can create. We recommend a structured approach based on departments, projects, or specific topics."
            />
            <FAQItem 
              question="What happens when a project ends?" 
              answer="Admins can archive channels to preserve the conversation history while removing them from the active channel list, keeping the workspace clean."
            />
            <FAQItem 
              question="Can I move members between channels?" 
              answer="Absolutely. Admins can easily add or remove members from channels at any time to reflect changes in team structure or project assignments."
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#7C5CFF] py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-12 relative z-10">
          <h2 className="text-[40px] md:text-[64px] font-bold text-white leading-[1.1]">
            Build a better team structure today.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-[#7C5CFF] rounded-md text-[14px] font-bold hover:bg-gray-100 uppercase tracking-wider">
              Start Building
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border-2 border-white text-white rounded-md text-[14px] font-bold hover:bg-white/10 uppercase tracking-wider">
              Contact Admin Support
            </button>
          </div>
        </div>
        {/* Curved top effect */}
        <div className="absolute top-0 left-0 w-full h-32 bg-white -translate-y-1/2 rounded-b-[100%] scale-x-150"></div>
      </section>

      
    </div>
  );
}
