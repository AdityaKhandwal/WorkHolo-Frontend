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
    <section className="pt-40 pb-20 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">MARKETING SOLUTIONS</p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Organize campaigns and manage team notifications.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Streamline your marketing workflow with WorkHolo Connect. Coordinate campaigns, automate notifications, and share updates via WorkHolo Connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
              EXPLORE MARKETING TOOLS
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] font-bold text-[15px] rounded-[4px] hover:bg-[#7C5CFF] hover:text-white transition-all uppercase tracking-widest">
              WATCH DEMO
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://picsum.photos/seed/marketing-hero/800/600" 
              alt="Marketing Dashboard" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Play fill="#7C5CFF" size={32} className="ml-1" />
              </button>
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
          <p className="text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-4">{label}</p>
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
      <div className="container mx-auto px-6 max-w-[900px]">
        <div className="flex justify-center mb-8">
          <span className="text-[40px] font-black italic tracking-tighter text-[#7C5CFF]">WorkHolo Connect</span>
        </div>
        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          "WorkHolo Connect has completely transformed how we manage our global marketing campaigns. The real-time notifications keep our team perfectly synced across every update."
        </blockquote>
        <div>
          <p className="font-bold text-[18px]">Sarah Jenkins</p>
          <p className="text-gray-600">Head of Marketing, WorkHolo</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState('Campaigns');
  const tabs = ['Campaigns', 'Notifications', 'Connect', 'Analytics'];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">Built for high-performance marketing.</h2>
          <p className="text-[18px] text-gray-600">Coordinate your strategy and manage team notifications in one unified platform.</p>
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
            <div className="mt-12 p-6 bg-purple-50 rounded-xl">
              <h3 className="font-bold text-[18px] mb-2">{activeTab}</h3>
              <p className="text-gray-600 text-[15px] mb-4">
                {activeTab === 'Campaigns' && "Organize and track your marketing campaigns from inception to launch."}
                {activeTab === 'Notifications' && "Automate team alerts so everyone stays updated on campaign progress."}
                {activeTab === 'Connect' && "Share updates instantly with partners and stakeholders via WorkHolo Connect."}
                {activeTab === 'Analytics' && "Monitor campaign performance and team productivity in real-time."}
              </p>
              <a href="#" className="flex items-center gap-2 text-[#7C5CFF] font-bold hover:underline">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="lg:w-2/3 p-8 bg-purple-50/30">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">
              <img 
                src={`https://picsum.photos/seed/marketing-template-${activeTab}/1200/800`} 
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
    { name: 'Capital One', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Capital_One_logo.svg/2560px-Capital_One_logo.svg.png' },
    { name: 'IBM', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png' },
    { name: 'Spotify', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_with_text.svg/2560px-Spotify_logo_with_text.svg.png' },
    { name: 'Box', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Box%2C_Inc._logo.svg/2560px-Box%2C_Inc._logo.svg.png' },
    { name: 'OpenAI', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/2560px-OpenAI_Logo.svg.png' },
    { name: 'Rivian', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Rivian_logo.svg/2560px-Rivian_logo.svg.png' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <p className="text-center text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-12">
          LEADING MARKETING TEAMS TRUST WORKHOLO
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
    { type: 'Blog', title: '5 Ways to Automate Marketing Notifications', image: 'https://picsum.photos/seed/marketing-blog1/400/250' },
    { type: 'Guide', title: 'Organizing Global Campaigns with WorkHolo', image: 'https://picsum.photos/seed/marketing-blog2/400/250' },
    { type: 'Case Study', title: 'How Top Brands Use WorkHolo Connect', image: 'https://picsum.photos/seed/marketing-blog3/400/250' },
    { type: 'E-book', title: 'The Future of Marketing Team Collaboration', image: 'https://picsum.photos/seed/marketing-ebook/400/250' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Marketing resources and insights.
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
      question: "How do I organize a new marketing campaign?",
      answer: "You can create dedicated campaign channels to organize assets, discussions, and timelines in one place."
    },
    {
      question: "Can I automate team notifications?",
      answer: "Yes, WorkHolo allows you to set up automated alerts for campaign milestones, task updates, and team mentions."
    },
    {
      question: "What is WorkHolo Connect?",
      answer: "WorkHolo Connect is a secure way to share updates and collaborate with external partners and agencies directly within your workspace."
    },
    {
      question: "Does it support real-time campaign tracking?",
      answer: "Absolutely. You can monitor progress, share instant updates, and manage notifications as your campaign evolves."
    },
    {
      question: "Can I manage multiple marketing teams?",
      answer: "Yes, the platform is designed to scale across multiple teams, allowing for centralized management and cross-team collaboration."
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


export default function MarketingSolution() {
  return (
    <div className="min-h-screen px-20 bg-white selection:bg-[#7C5CFF] selection:text-white">
      
      <main>
        <Hero />
        
        <FeatureSection 
          label="CAMPAIGN MANAGEMENT"
          title="Organize your marketing campaigns in one place."
          description="Plan, execute, and track your marketing initiatives with precision. WorkHolo provides a centralized hub for all your campaign assets and discussions."
          linkText="Learn more about campaigns"
          imageSrc="https://picsum.photos/seed/marketing-campaigns/800/500"
          bgColor="bg-[#7C5CFF]"
        />
        
        <FeatureSection 
          label="TEAM NOTIFICATIONS"
          title="Manage team alerts and notifications."
          description="Keep everyone in the loop with automated notifications. Ensure your marketing team never misses a critical update or campaign milestone."
          linkText="Explore notification tools"
          imageSrc="https://picsum.photos/seed/marketing-notifications/800/500"
          bgColor="bg-[#7C5CFF]"
          reverse={true}
        />
        
        <FeatureSection 
          label="WORKHOLO CONNECT"
          title="Share updates instantly via Connect."
          description="Bridge the gap between teams and partners. Use WorkHolo Connect to share real-time updates and collaborate on marketing strategies seamlessly."
          linkText="Discover WorkHolo Connect"
          imageSrc="https://picsum.photos/seed/marketing-connect/800/500"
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
