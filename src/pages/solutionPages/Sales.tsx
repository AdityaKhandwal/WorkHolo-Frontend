import React, { useState } from "react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { motion } from "motion/react";

const FAQItem = ({ question, children }: { question: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-[18px] md:text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#1264a3]">{question}</span>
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

export default function Sales() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d] selection:bg-[#ecb22e] selection:text-black">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
            SALES ACCELERATION PLATFORM
          </span>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] tracking-tight mb-6">
            Powerful Dialer for High-Performing Sales Teams
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-8 max-w-lg">
            Automate outbound calls, manage leads, and close deals faster. Stop manual dialing and start closing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white text-[15px] font-bold rounded-md hover:bg-[#611f69] transition-all">
              GET STARTED
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] text-[15px] font-bold rounded-md hover:border-black hover:text-black transition-all">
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
            src="https://picsum.photos/seed/dialer-hero/1200/800"
            alt="Sales Dialer Interface"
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

      {/* Feature 1: Manual Dialing Problems */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/sales-team/800/600"
            alt="Sales Team Working"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            Stop wasting time on manual dialing.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            Manual dialing is slow and prone to errors. Our automated dialer connects your team with more prospects in less time, eliminating dead air and increasing talk time.
          </p>
        </div>
      </section>

      {/* Feature 2: Analytics & Follow-ups */}
      <section className="py-24 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
              CALL ANALYTICS
            </span>
            <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
              Never miss a follow-up again.
            </h2>
            <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
              With built-in call analytics and automated reminders, your team stays on top of every lead. Track performance metrics and optimize your sales cycle with real-time data.
            </p>
            <button className="flex items-center gap-2 text-[#1264a3] font-bold hover:underline">
              Learn more about analytics <ArrowRight size={18} />
            </button>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://picsum.photos/seed/analytics/800/600"
              alt="Call Analytics Dashboard"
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
          <FAQItem question="How does the automated dialer work?">
            Our system automatically dials through your lead list and only connects your agents when a live person answers, maximizing efficiency.
          </FAQItem>
          <FAQItem question="Can I integrate it with my CRM?">
            Yes, we offer seamless integrations with popular CRMs like Salesforce, HubSpot, and Pipedrive to sync your data instantly.
          </FAQItem>
          <FAQItem question="What kind of analytics do you provide?">
            We track call duration, connection rates, conversion metrics, and agent performance to give you a complete picture of your sales operations.
          </FAQItem>
          <FAQItem question="Is there a limit on the number of calls?">
            Our plans offer various call volume limits, including unlimited calling options for high-volume sales teams.
          </FAQItem>
          <FAQItem question="How secure is my lead data?">
            We use enterprise-grade encryption and follow strict data protection protocols to ensure your lead information is always safe.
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
            Close more deals with the world's most powerful dialer
          </h2>
          <div className="flex justify-center">
            <button className="px-10 py-5 bg-white text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-gray-100 transition-all uppercase tracking-wider">
              GET STARTED FOR FREE
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
