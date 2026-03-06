import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  Plus, 
  Minus, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Download,
  Play
} from 'lucide-react';


const Hero = () => {
  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-[#7C5CFF] mb-4">AFFORDABLE BUSINESS TOOLS</p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Professional communication for small businesses.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            BizConnect provides simple, powerful, and affordable communication tools designed specifically for growing teams. No complex setup, just results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest shadow-xl shadow-[#7C5CFF]/30">
              START FREE TRIAL
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] font-bold text-[15px] rounded-[4px] hover:bg-[#7C5CFF]/5 transition-all uppercase tracking-widest">
              VIEW PRICING
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://picsum.photos/seed/biz-hero/800/600" 
              alt="Small Business Platform" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Play fill="#7C5CFF" size={32} className="ml-1" />
              </button>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <ArrowRight className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Setup Time</p>
                <p className="text-2xl font-black text-gray-900">Under 5 Mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureSection = ({ label, title, description, linkText, imageSrc, bgColor, reverse = false }: any) => {
  return (
    <section className="py-20 overflow-hidden">
      <div className={`container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <div className={`${reverse ? 'lg:order-2' : ''}`}>
          <p className="text-[13px] font-bold uppercase tracking-widest text-[#7C5CFF] mb-4">{label}</p>
          <h2 className="text-[36px] lg:text-[44px] font-black leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-[18px] text-gray-700 mb-8 leading-relaxed">
            {description}
          </p>
          <a href="#" className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline group">
            {linkText} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className={`relative ${reverse ? 'lg:order-1' : ''}`}>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full ${bgColor} opacity-10 -z-10`} />
          <div className="rounded-xl overflow-hidden shadow-xl border border-gray-100 bg-white">
            <img 
              src={imageSrc} 
              alt={title} 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const QuoteSection = () => {
  return (
    <section className="flex justify-center py-24 bg-white text-center">
      <div className="container mx-auto px-6 max-w-[900px]">
        <div className="flex justify-center mb-8">
          <span className="text-[40px] font-black italic tracking-tighter text-[#7C5CFF]">BizConnect+</span>
        </div>
        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          'As a small business owner, I needed something that just worked without a massive price tag. BizConnect has been a game changer for our customer service.'
        </blockquote>
        <div>
          <p className="font-bold text-[18px]">Sarah Jenkins</p>
          <p className="text-gray-600">Owner, The Local Bakery</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState('Setup');
  const tabs = ['Setup', 'Routing', 'Analytics', 'Support'];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">Simple tools for complex needs.</h2>
          <p className="text-[18px] text-gray-600">Everything you need to manage your business communication in one place.</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/3 border-r border-gray-100 p-8">
            <div className="flex flex-col gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-left px-6 py-4 rounded-lg font-bold transition-all ${activeTab === tab ? 'bg-[#7C5CFF] text-white shadow-md' : 'hover:bg-gray-50 text-gray-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-12 p-6 bg-[#7C5CFF]/5 rounded-xl border border-[#7C5CFF]/10">
              <h3 className="font-bold text-[18px] mb-2">{activeTab}</h3>
              <p className="text-gray-600 text-[15px] mb-4">
                {activeTab === 'Setup' && "Get your business number and dashboard ready in less than 5 minutes."}
                {activeTab === 'Routing' && "Automatically send calls to the right person based on time or department."}
                {activeTab === 'Analytics' && "See call volume, duration, and peak times to optimize your staffing."}
                {activeTab === 'Support' && "Our team is here 24/7 to help your small business succeed."}
              </p>
              <a href="#" className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="lg:w-2/3 p-8 bg-[#7C5CFF]/5">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">
              <img 
                src={`https://picsum.photos/seed/biz-template-${activeTab}/1200/800`} 
                alt={`${activeTab} view`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InnovativeCompanies = () => {
  const logos = [
    { name: 'Local Cafe', src: 'https://picsum.photos/seed/logo1/200/100' },
    { name: 'Pet Shop', src: 'https://picsum.photos/seed/logo2/200/100' },
    { name: 'Bakery', src: 'https://picsum.photos/seed/logo3/200/100' },
    { name: 'Gym', src: 'https://picsum.photos/seed/logo4/200/100' },
    { name: 'Studio', src: 'https://picsum.photos/seed/logo5/200/100' },
    { name: 'Clinic', src: 'https://picsum.photos/seed/logo6/200/100' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <p className="text-center text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-12">
          OVER 10,000 SMALL BUSINESSES TRUST BIZCONNECT
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo) => (
            <div key={logo.name} className="flex justify-center">
              <img src={logo.src} alt={logo.name} className="h-12 object-contain rounded" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ResourcesSection = () => {
  const resources = [
    { type: 'Blog', title: 'How to scale your small business communication', image: 'https://picsum.photos/seed/bizblog1/400/250' },
    { type: 'Guide', title: 'Setting up your first professional phone system', image: 'https://picsum.photos/seed/bizblog2/400/250' },
    { type: 'Case Study', title: 'How a local bakery increased sales by 30%', image: 'https://picsum.photos/seed/bizblog3/400/250' },
    { type: 'E-book', title: 'The ultimate guide to small business analytics', image: 'https://picsum.photos/seed/bizebook/400/250' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Resources for growing businesses.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((res, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[1.6/1] rounded-lg overflow-hidden mb-4 shadow-md">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-gray-500 mb-2">{res.type}</p>
              <h3 className="text-[18px] font-black leading-tight mb-4 group-hover:text-[#7C5CFF] transition-colors">{res.title}</h3>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[13px] font-bold uppercase tracking-widest text-[#7C5CFF]">READ MORE</span>
                <ArrowRight size={16} className="text-[#7C5CFF] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-4"
      >
        <span className="text-[18px] lg:text-[20px] font-bold">{question}</span>
        {isOpen ? <ChevronDown size={24} className="rotate-180 transition-transform text-[#7C5CFF]" /> : <ChevronDown size={24} className="transition-transform" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-8 px-4 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      question: "How much does BizConnect cost?",
      answer: "Our plans start at just $19/month, designed to be affordable for even the smallest teams."
    },
    {
      question: "How long does setup take?",
      answer: "Most businesses are up and running in less than 5 minutes. No technical expertise required."
    },
    {
      question: "Can I keep my existing business number?",
      answer: "Yes! We offer free number porting so you can keep your established business identity."
    },
    {
      question: "What kind of analytics do I get?",
      answer: "You get clear insights into call volume, missed calls, peak times, and team performance."
    },
    {
      question: "Is there a long-term contract?",
      answer: "No. All our plans are month-to-month. You can cancel or change your plan at any time."
    }
  ];

  return (
    <section className="flex justify-center py-24 bg-white">
      <div className="container mx-auto px-6 max-w-[800px]">
        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Frequently asked questions
        </h2>
        <div className="border-t border-gray-200">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};


export default function SmallBussinesses() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#7C5CFF] selection:text-white">
      
      <main>
        <Hero />
        
        <FeatureSection 
          label="EASY SETUP"
          title="Get started in minutes, not days."
          description="We've removed the complexity of business communication. Pick a number, set your greeting, and start receiving calls instantly."
          linkText="See how it works"
          imageSrc="https://picsum.photos/seed/biz-setup/800/500"
          bgColor="bg-[#7C5CFF]"
        />
        
        <FeatureSection 
          label="SMART CALL ROUTING"
          title="Never miss a customer call again."
          description="Intelligently route calls to your mobile, office, or team members based on your business hours and availability."
          linkText="Explore routing"
          imageSrc="https://picsum.photos/seed/biz-routing/800/500"
          bgColor="bg-[#7C5CFF]"
          reverse={true}
        />
        
        <FeatureSection 
          label="BASIC ANALYTICS"
          title="Understand your business growth."
          description="Get simple, clear reports on your call volume and customer engagement. Data you can actually use to make decisions."
          linkText="View analytics"
          imageSrc="https://picsum.photos/seed/biz-analytics/800/500"
          bgColor="bg-[#7C5CFF]"
        />

        <QuoteSection />
        <TemplateShowcase />
        <InnovativeCompanies />
        <ResourcesSection />
        <FAQSection />
      </main>
   
    </div>
  );
}
