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
  Play,
  Activity,
  Server,
  Bell,
  CheckCircle
} from 'lucide-react';


const Hero = () => {
  return (
    <section className="pt-48 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-brand mb-4">REAL-TIME SERVICE STATUS</p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            All systems are operational.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Monitor our platform's real-time performance, uptime statistics, and notifications about scheduled server maintenance affecting messaging or team creation.
          </p>
          <button className="px-8 py-4 bg-brand text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            VIEW UPTIME HISTORY
          </button>
        </div>
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="font-bold text-gray-800">Operational</span>
              </div>
              <span className="text-gray-500 text-sm">Last updated: Just now</span>
            </div>
            <div className="space-y-6">
              {[
                { name: 'Messaging API', status: 'Operational', uptime: '99.99%' },
                { name: 'Team Creation', status: 'Operational', uptime: '99.95%' },
                { name: 'Voice Infrastructure', status: 'Operational', uptime: '100%' },
                { name: 'Database Clusters', status: 'Operational', uptime: '99.98%' }
              ].map((service) => (
                <div key={service.name} className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div>
                    <p className="font-bold text-gray-800">{service.name}</p>
                    <p className="text-xs text-gray-500">Uptime: {service.uptime}</p>
                  </div>
                  <CheckCircle className="text-green-500" size={20} />
                </div>
              ))}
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
      <div className={`container-custom grid lg:grid-cols-2 gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <div className={`${reverse ? 'lg:order-2' : ''}`}>
          <p className="text-[13px] font-bold uppercase tracking-widest text-brand mb-4">{label}</p>
          <h2 className="text-[36px] lg:text-[44px] font-black leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-[18px] text-gray-700 mb-8 leading-relaxed">
            {description}
          </p>
          <a href="#" className="flex items-center gap-2 text-brand font-bold hover:underline group">
            {linkText} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className={`relative ${reverse ? 'lg:order-1' : ''}`}>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full ${bgColor} opacity-20 -z-10`} />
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
      <div className="container-custom max-w-[900px]">
        <div className="flex justify-center mb-8">
          <span className="text-[40px] font-black italic tracking-tighter text-brand">StatusCheck+</span>
        </div>
        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          'Our commitment to transparency ensures that every team knows exactly when our systems are at peak performance, allowing for uninterrupted collaboration.'
        </blockquote>
        <div>
          <p className="font-bold text-[18px]">Daniel Roberts</p>
          <p className="text-gray-600">Infrastructure Lead, StatusCheck+</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState('Messaging');
  const tabs = ['Messaging', 'Team Creation', 'Voice API', 'Database'];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">System-wide transparency.</h2>
          <p className="text-[18px] text-gray-600">Track the health of every core feature across our entire infrastructure.</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/3 border-r border-gray-100 p-8">
            <div className="flex flex-col gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-left px-6 py-4 rounded-lg font-bold transition-all ${activeTab === tab ? 'bg-brand text-white shadow-md' : 'hover:bg-gray-50 text-gray-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-12 p-6 bg-brand/5 rounded-xl">
              <h3 className="font-bold text-[18px] mb-2">{activeTab}</h3>
              <p className="text-gray-600 text-[15px] mb-4">
                {activeTab === 'Messaging' && "Real-time monitoring of message delivery, socket connections, and chat history retrieval."}
                {activeTab === 'Team Creation' && "Status of workspace provisioning, user invitations, and role management services."}
                {activeTab === 'Voice API' && "Uptime tracking for SIP trunks, WebRTC gateways, and call routing infrastructure."}
                {activeTab === 'Database' && "Performance metrics for our distributed database clusters and data synchronization."}
              </p>
              <a href="#" className="flex items-center gap-2 text-brand font-bold hover:underline">
                View detailed metrics <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="lg:w-2/3 p-8 bg-brand/5">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">
              <img 
                src={`https://picsum.photos/seed/status-${activeTab}/1200/800`} 
                alt={`${activeTab} status`} 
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
    { name: 'Capital One', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Capital_One_logo.svg/2560px-Capital_One_logo.svg.png' },
    { name: 'IBM', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png' },
    { name: 'Spotify', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_with_text.svg/2560px-Spotify_logo_with_text.svg.png' },
    { name: 'Box', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Box%2C_Inc._logo.svg/2560px-Box%2C_Inc._logo.svg.png' },
    { name: 'OpenAI', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/2560px-OpenAI_Logo.svg.png' },
    { name: 'Rivian', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Rivian_logo.svg/2560px-Rivian_logo.svg.png' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <p className="text-center text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-12">
          TRUSTED BY TEAMS WHO REQUIRE 100% RELIABILITY
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo) => (
            <div key={logo.name} className="flex justify-center">
              <img src={logo.src} alt={logo.name} className="h-8 object-contain" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ResourcesSection = () => {
  const resources = [
    { type: 'Update', title: 'Scheduled maintenance for Messaging API on March 15', image: 'https://picsum.photos/seed/status1/400/250' },
    { type: 'Report', title: 'Q1 System Reliability and Uptime Performance Review', image: 'https://picsum.photos/seed/status2/400/250' },
    { type: 'Guide', title: 'How to subscribe to real-time incident notifications', image: 'https://picsum.photos/seed/status3/400/250' },
    { type: 'Post-Mortem', title: 'Analysis of the Database Latency Incident (Feb 22)', image: 'https://picsum.photos/seed/status4/400/250' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Recent updates and maintenance.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((res, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[1.6/1] rounded-lg overflow-hidden mb-4 shadow-md">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-gray-500 mb-2">{res.type}</p>
              <h3 className="text-[18px] font-black leading-tight mb-4 group-hover:text-brand transition-colors">{res.title}</h3>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[13px] font-bold uppercase tracking-widest text-brand">READ MORE</span>
                <ArrowRight size={16} className="text-brand group-hover:translate-x-1 transition-transform" />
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
        {isOpen ? <ChevronDown size={24} className="rotate-180 transition-transform" /> : <ChevronDown size={24} className="transition-transform" />}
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
      question: "How often is the status page updated?",
      answer: "Our status page is updated automatically every 60 seconds based on real-time health checks from our monitoring clusters."
    },
    {
      question: "Can I get notifications for maintenance?",
      answer: "Yes. You can subscribe via email or SMS to receive alerts about scheduled maintenance and active incidents."
    },
    {
      question: "What features are affected during maintenance?",
      answer: "Maintenance typically affects specific features like messaging or team creation. We provide detailed impact reports for every scheduled window."
    },
    {
      question: "Where can I find uptime history?",
      answer: "You can view our historical uptime data for the last 90 days by clicking the 'View Uptime History' button at the top of this page."
    },
    {
      question: "Does status monitoring cover all regions?",
      answer: "Yes. We monitor our global infrastructure across all regions to ensure consistent performance for all users worldwide."
    }
  ];

  return (
    <section className="flex justify-center py-24 bg-white">
      <div className="container-custom max-w-[800px]">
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


export default function StatusPage() {
  return (
    <div className="min-h-screen px-20 bg-white selection:bg-brand selection:text-white">
      <main>
        <Hero />
        
        <FeatureSection 
          label="REAL-TIME MONITORING"
          title="Uptime you can trust."
          description="We maintain a 99.9% uptime guarantee. Track our real-time availability across all core services including messaging and team creation."
          linkText="View uptime dashboard"
          imageSrc="https://picsum.photos/seed/status-uptime/800/500"
          bgColor="bg-brand"
        />
        
        <FeatureSection 
          label="SERVER MAINTENANCE"
          title="Stay ahead of updates."
          description="Receive instant notifications about scheduled server maintenance. We plan updates during low-traffic hours to minimize impact on your team."
          linkText="Maintenance schedule"
          imageSrc="https://picsum.photos/seed/status-maintenance/800/500"
          bgColor="bg-brand"
          reverse={true}
        />
        
        <FeatureSection 
          label="INCIDENT REPORTING"
          title="Transparent communication."
          description="In the rare event of a service disruption, we provide detailed real-time updates and comprehensive post-mortem reports."
          linkText="Incident archive"
          imageSrc="https://picsum.photos/seed/status-incident/800/500"
          bgColor="bg-brand"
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
