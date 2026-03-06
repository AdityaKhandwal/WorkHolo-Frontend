import React, { useState } from "react";
import { ArrowRight, ChevronDown, ClipboardList, Play, ShieldCheck, UserCheck } from "lucide-react";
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

export default function FinancialServices() {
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
            FINANCIAL SECURITY & COMPLIANCE
          </span>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] tracking-tight mb-6">
            Secure financial communication for your institution.
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-8 max-w-lg">
            Protect your assets and maintain full compliance with our advanced call recording and verification systems.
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
            src="https://picsum.photos/seed/finance-security/1200/800"
            alt="Financial Security Interface"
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

      {/* Feature 1: Secure Call Recording */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/call-recording/800/600"
            alt="Secure Call Recording"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="w-12 h-12 bg-[#7C5CFF]/10 rounded-lg flex items-center justify-center mb-6">
            <ShieldCheck className="text-[#7C5CFF]" size={28} />
          </div>
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            End-to-end encrypted call recording.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            Capture every interaction with military-grade encryption. Our secure call recording ensures all financial advice and transactions are documented for your protection.
          </p>
        </div>
      </section>

      {/* Feature 2: Customer Verification */}
      <section className="py-24 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-12 bg-[#7C5CFF]/10 rounded-lg flex items-center justify-center mb-6">
              <UserCheck className="text-[#7C5CFF]" size={28} />
            </div>
            <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
              IDENTITY PROTECTION
            </span>
            <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
              Instant customer verification.
            </h2>
            <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
              Verify identities in real-time with multi-factor authentication and biometric checks. Prevent fraud before it happens with our integrated verification suite.
            </p>
            <button className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
              Learn more about verification <ArrowRight size={18} />
            </button>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://picsum.photos/seed/verification/800/600"
              alt="Customer Verification"
              className="w-full rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Call Logs for Compliance */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/compliance-logs/800/600"
            alt="Compliance Logs"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="w-12 h-12 bg-[#7C5CFF]/10 rounded-lg flex items-center justify-center mb-6">
            <ClipboardList className="text-[#7C5CFF]" size={28} />
          </div>
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            Immutable call logs for compliance.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            Maintain a complete audit trail with automated call logging. Meet MiFID II, GDPR, and other regulatory requirements with ease and transparency.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-black text-center mb-16">Frequently asked questions</h2>
        <div className="space-y-2">
          <FAQItem question="How secure is the call recording?">
            All recordings are encrypted at rest and in transit using AES-256 encryption, ensuring only authorized personnel can access them.
          </FAQItem>
          <FAQItem question="Does this meet GDPR and MiFID II requirements?">
            Yes, our platform is built from the ground up to be fully compliant with global financial regulations, including GDPR, MiFID II, and HIPAA.
          </FAQItem>
          <FAQItem question="How does customer verification work?">
            We use a combination of automated ID checks, biometric facial recognition, and secure knowledge-based authentication (KBA).
          </FAQItem>
          <FAQItem question="Can we export call logs for audits?">
            Absolutely. Call logs can be exported in multiple formats (CSV, PDF, JSON) and integrated directly into your existing compliance tools.
          </FAQItem>
          <FAQItem question="What happens if a recording is tampered with?">
            Our logs are immutable and use cryptographic hashing to detect any unauthorized changes, providing a verifiable audit trail.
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
            Secure your financial communications today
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
