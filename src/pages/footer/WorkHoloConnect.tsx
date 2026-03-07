import React, { useState } from "react";
import { ArrowRight, ChevronDown, Eye, Play, Shield, Users } from "lucide-react";
import { motion } from "motion/react";

const FAQItem = ({ question, children }: { question: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-[18px] md:text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#7C5CFF]">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={24} />
      </button>
      {isOpen && (
        <div className="pb-6 text-[16px] text-[#616061] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

export default function WorkHoloConnect() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d] selection:bg-[#7C5CFF] selection:text-white">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
            ROLE-BASED ACCESS CONTROL
          </span>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] tracking-tight mb-6">
            WorkHolo Connect: Precision Control for Your Team.
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-8 max-w-lg">
            Manage module visibility and permissions with ease. Define roles for Owners, Admins, and Members to ensure everyone has exactly what they need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white text-[15px] font-bold rounded-md hover:opacity-90 transition-all">
              GET STARTED
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-[#7C5CFF] hover:text-white transition-all">
              TALK TO SALES
            </button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
        >
          <img
            src="https://picsum.photos/seed/workholo-connect-hero/1200/800"
            alt="WorkHolo Connect Interface"
            className="w-full aspect-[16/10] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Play fill="#7C5CFF" className="text-[#7C5CFF] ml-1" size={32} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature 1: Role Management */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/role-management/800/600"
            alt="Granular Role Management"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="w-12 h-12 bg-[#7C5CFF]/10 rounded-lg flex items-center justify-center mb-6">
            <Shield className="text-[#7C5CFF]" size={24} />
          </div>
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            Granular Role Management for Every Module.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            Assign specific permissions to different user levels. Whether it's the Owner with full oversight or a Member with focused access, WorkHolo Connect keeps your workspace organized.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-100 rounded-lg">
              <h3 className="font-bold mb-1">Owner</h3>
              <p className="text-sm text-[#616061]">Full control over all modules and billing.</p>
            </div>
            <div className="p-4 border border-gray-100 rounded-lg">
              <h3 className="font-bold mb-1">Admin</h3>
              <p className="text-sm text-[#616061]">Manage users and module settings.</p>
            </div>
            <div className="p-4 border border-gray-100 rounded-lg">
              <h3 className="font-bold mb-1">Member</h3>
              <p className="text-sm text-[#616061]">Access modules based on assigned visibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Module Visibility */}
      <section className="py-24 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
              MODULE VISIBILITY
            </span>
            <div className="w-12 h-12 bg-[#7C5CFF]/10 rounded-lg flex items-center justify-center mb-6">
              <Eye className="text-[#7C5CFF]" size={24} />
            </div>
            <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
              Control What Your Team Sees.
            </h2>
            <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
              Hide or show entire modules based on user roles. Reduce clutter and enhance security by ensuring sensitive tools are only visible to those who need them.
            </p>
            <button className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
              Learn more about module visibility <ArrowRight size={18} />
            </button>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://picsum.photos/seed/module-visibility/800/600"
              alt="Module Visibility Controls"
              className="w-full rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-black text-center mb-16">Frequently asked questions</h2>
        <div className="space-y-2">
          <FAQItem question="What roles are available in WorkHolo Connect?">
            WorkHolo Connect offers three primary roles: Owner, Admin, and Member. Each role has a distinct set of permissions that can be further customized for module visibility.
          </FAQItem>
          <FAQItem question="Can I customize module visibility for specific members?">
            Yes, visibility can be toggled per role for each module in the workspace. This ensures that only relevant tools are shown to each user group.
          </FAQItem>
          <FAQItem question="Is there a limit to how many Admins I can have?">
            No, you can assign as many Admins as your team structure requires. This allows for flexible management of large organizations.
          </FAQItem>
          <FAQItem question="How does module visibility improve security?">
            By restricting access to sensitive modules, you minimize the risk of unauthorized data exposure and ensure that critical settings are only accessible to trusted roles.
          </FAQItem>
          <FAQItem question="Can I change a user's role later?">
            Absolutely. Roles can be updated instantly from the management dashboard, and the changes will reflect in the user's workspace immediately.
          </FAQItem>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-[#7C5CFF] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute bottom-0 left-0 w-full h-[30%] bg-white rounded-[100%_100%_0_0] transform scale-x-150 translate-y-1/2"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-[40px] md:text-[56px] font-black text-white mb-12">
            Take control of your team's workspace with WorkHolo Connect
          </h2>
          <div className="flex justify-center">
            <button className="px-10 py-5 bg-white text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-gray-100 transition-all uppercase tracking-wider">
              GET STARTED
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
