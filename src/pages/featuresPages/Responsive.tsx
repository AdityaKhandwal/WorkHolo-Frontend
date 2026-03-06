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

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">RESPONSIVE WORKSPACE</p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Work from anywhere on mobile and tablet.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Our responsive web application allows teams to join, communicate and collaborate anytime, anywhere using mobile phones or tablets.
          </p>
          <button className="px-8 py-4 bg-slack-purple-dark text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            EXPLORE PLATFORM
          </button>
        </div>
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://picsum.photos/seed/slack-hero/800/600" 
              alt="Responsive Web App" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Play fill="#000" size={32} className="ml-1" />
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
      <div className={`container-custom grid lg:grid-cols-2 gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
        <div className={`${reverse ? 'lg:order-2' : ''}`}>
          <p className="text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-4">{label}</p>
          <h2 className="text-[36px] lg:text-[44px] font-black leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-[18px] text-gray-700 mb-8 leading-relaxed">
            {description}
          </p>
          <a href="#" className="flex items-center gap-2 text-slack-blue font-bold hover:underline group">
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
          <span className="text-[40px] font-black italic tracking-tighter text-[#000]">WorkFlow+</span>
        </div>
        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          'The responsive design allows our team to stay connected and productive whether we are working from mobile phones, tablets or laptops.'
        </blockquote>
        <div>
          <p className="font-bold text-[18px]">Daniel Roberts</p>
          <p className="text-gray-600">Product Manager, WorkFlow+</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState('Mobile');
  const tabs = ['Mobile', 'Tablet', 'Remote Work', 'Productivity'];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">Designed for modern teams.</h2>
          <p className="text-[18px] text-gray-600">Access your workspace from any device with a fully responsive interface.</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/3 border-r border-gray-100 p-8">
            <div className="flex flex-col gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-left px-6 py-4 rounded-lg font-bold transition-all ${activeTab === tab ? 'bg-slack-purple text-white shadow-md' : 'hover:bg-gray-50 text-gray-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-12 p-6 bg-blue-50 rounded-xl">
              <h3 className="font-bold text-[18px] mb-2">{activeTab}</h3>
              <p className="text-gray-600 text-[15px] mb-4">
                {activeTab === 'Mobile' && "Stay connected with your team directly from your smartphone."}
                {activeTab === 'Tablet' && "A tablet-optimized layout helps you manage work efficiently."}
                {activeTab === 'Remote Work' && "Perfect for remote teams who collaborate from anywhere."}
                {activeTab === 'Productivity' && "Track tasks, discussions and updates in one platform."}
              </p>
              <a href="#" className="flex items-center gap-2 text-slack-blue font-bold hover:underline">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="lg:w-2/3 p-8 bg-blue-50/30">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">
              <img 
                src={`https://picsum.photos/seed/slack-template-${activeTab}/1200/800`} 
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
      <div className="container-custom">
        <p className="text-center text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-12">
          TEAMS WORLDWIDE TRUST RESPONSIVE WORK PLATFORMS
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
    { type: 'Blog', title: 'Why responsive apps are important for remote teams', image: 'https://picsum.photos/seed/blog1/400/250' },
    { type: 'Guide', title: 'Designing web apps for mobile and tablet devices', image: 'https://picsum.photos/seed/blog2/400/250' },
    { type: 'Case Study', title: 'How companies collaborate using responsive platforms', image: 'https://picsum.photos/seed/blog3/400/250' },
    { type: 'E-book', title: 'The future of work: mobile-first productivity tools', image: 'https://picsum.photos/seed/ebook/400/250' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Learn more about responsive teamwork.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resources.map((res, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[1.6/1] rounded-lg overflow-hidden mb-4 shadow-md">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <p className="text-[14px] text-gray-500 mb-2">{res.type}</p>
              <h3 className="text-[18px] font-black leading-tight mb-4 group-hover:text-slack-blue transition-colors">{res.title}</h3>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[13px] font-bold uppercase tracking-widest text-slack-blue">READ MORE</span>
                <ArrowRight size={16} className="text-slack-blue group-hover:translate-x-1 transition-transform" />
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
      question: "Can I use the platform on mobile devices?",
      answer: "Yes. The web application is fully responsive and optimized for smartphones and tablets."
    },
    {
      question: "Do I need to install an app?",
      answer: "No installation is required. You can access everything directly through your browser."
    },
    {
      question: "Can remote teams collaborate easily?",
      answer: "Yes. The platform allows teams to join, communicate and manage work together from anywhere."
    },
    {
      question: "Does it support tablets and larger screens?",
      answer: "Yes. The interface automatically adapts to tablets, laptops and desktops."
    },
    {
      question: "Is the platform available anytime?",
      answer: "Yes. Teams can join and work anytime from anywhere using their devices."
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


export default function MakeResponsive() {
  return (
    <div className="min-h-screen px-20 bg-white selection:bg-slack-purple selection:text-white">
      <main>
        <Hero />
        
        <FeatureSection 
          label="MOBILE FRIENDLY"
          title="Access work from any device."
          description="The responsive interface automatically adapts to mobile phones and tablets so your team can stay connected anywhere."
          linkText="Learn more"
          imageSrc="https://picsum.photos/seed/slack-easy/800/500"
          bgColor="bg-blue-500"
        />
        
        <FeatureSection 
          label="REMOTE COLLABORATION"
          title="Join your team anytime."
          description="Whether you are traveling or working remotely, the platform allows you to connect with your team instantly."
          linkText="Discover features"
          imageSrc="https://picsum.photos/seed/slack-quick/800/500"
          bgColor="bg-green-500"
          reverse={true}
        />
        
        <FeatureSection 
          label="SMART PRODUCTIVITY"
          title="Work smarter with responsive tools."
          description="Organize discussions, manage tasks and stay productive with a responsive web experience across all devices."
          linkText="Contact our team"
          imageSrc="https://picsum.photos/seed/slack-custom/800/500"
          bgColor="bg-yellow-500"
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