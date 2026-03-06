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
    <section className="pt-32 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            ENTERPRISE SECURITY
          </p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Secure enterprise access with Single Sign-On.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Simplify authentication with Single Sign-On (SSO). Users can securely access multiple enterprise systems with one login while maintaining high-level security and compliance.
          </p>
          <button className="px-8 py-4 bg-slack-purple-dark text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            EXPLORE SSO
          </button>
        </div>

        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://picsum.photos/seed/sso-hero/800/600" 
              alt="SSO Login System"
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

          <p className="text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            {label}
          </p>

          <h2 className="text-[36px] lg:text-[44px] font-black leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>

          <p className="text-[18px] text-gray-700 mb-8 leading-relaxed">
            {description}
          </p>

          <a href="#" className="flex items-center gap-2 text-slack-blue font-bold hover:underline group">
            {linkText}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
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
    <section className="py-24 bg-white text-center">

      <div className="container-custom max-w-[900px]">

        <div className="flex justify-center mb-8">
          <span className="text-[40px] font-black italic tracking-tighter text-[#000]">
            SecureAuth
          </span>
        </div>

        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          'Single Sign-On simplifies authentication while maintaining enterprise-grade security across all systems.'
        </blockquote>

        <div>
          <p className="font-bold text-[18px]">
            Michael Johnson
          </p>

          <p className="text-gray-600">
            Security Architect, SecureAuth
          </p>
        </div>

      </div>

    </section>
  );
};

const TemplateShowcase = () => {

  const [activeTab, setActiveTab] = useState('Authentication');

  const tabs = [
    'Authentication',
    'Security',
    'Identity Management',
    'Compliance'
  ];

  return (
    <section className="py-24 bg-gray-50">

      <div className="container-custom">

        <div className="text-center mb-16">

          <h2 className="text-[44px] font-black mb-4 tracking-tight">
            Enterprise identity access simplified
          </h2>

          <p className="text-[18px] text-gray-600">
            Secure authentication and identity management powered by Single Sign-On.
          </p>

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

              <h3 className="font-bold text-[18px] mb-2">
                {activeTab}
              </h3>

              <p className="text-gray-600 text-[15px] mb-4">

                {activeTab === 'Authentication' && "Secure login using a single identity across enterprise applications."}

                {activeTab === 'Security' && "Protect sensitive systems with enterprise-grade authentication and security layers."}

                {activeTab === 'Identity Management' && "Manage user identities and access control across all systems."}

                {activeTab === 'Compliance' && "Ensure regulatory compliance with secure identity management practices."}

              </p>

              <a href="#" className="flex items-center gap-2 text-slack-blue font-bold hover:underline">
                Learn more <ArrowRight size={16}/>
              </a>

            </div>

          </div>

          <div className="lg:w-2/3 p-8 bg-blue-50/30">

            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">

              <img
                src={`https://picsum.photos/seed/sso-template-${activeTab}/1200/800`}
                alt={activeTab}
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

const FAQItem = ({ question, answer }: any) => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-4"
      >

        <span className="text-[18px] lg:text-[20px] font-bold">
          {question}
        </span>

        {isOpen
          ? <ChevronDown size={24} className="rotate-180 transition-transform"/>
          : <ChevronDown size={24} className="transition-transform"/>
        }

      </button>

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{height:0,opacity:0}}
            animate={{height:'auto',opacity:1}}
            exit={{height:0,opacity:0}}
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
      question:"What is Single Sign-On (SSO)?",
      answer:"Single Sign-On allows users to access multiple enterprise systems with one secure login."
    },

    {
      question:"Is SSO secure?",
      answer:"Yes. SSO integrates advanced authentication protocols and enterprise security standards."
    },

    {
      question:"Does SSO support identity providers?",
      answer:"Yes. It integrates with popular identity providers like Google, Microsoft and Okta."
    },

    {
      question:"Can enterprises manage user access?",
      answer:"Administrators can control authentication, permissions and identity access centrally."
    },

    {
      question:"Is SSO suitable for large organizations?",
      answer:"Yes. It is designed for enterprise-scale security and identity management."
    }

  ];

  return (
    <section className="py-24 bg-white">

      <div className="container-custom max-w-[800px]">

        <h2 className="text-[36px] font-black text-center mb-16 tracking-tight">
          Frequently asked questions
        </h2>

        <div className="border-t border-gray-200">

          {faqs.map((faq,idx)=>(
            <FAQItem key={idx} {...faq}/>
          ))}

        </div>

      </div>

    </section>
  );
};

const BottomCTA = () => {

  return (
    <section className="py-32 bg-slack-purple text-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-10 mix-blend-overlay"/>

      <div className="container-custom text-center relative z-10">

        <h2 className="text-[48px] lg:text-[64px] font-black mb-12 tracking-tight">
          Secure your enterprise login today
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button className="px-10 py-5 bg-white text-slack-purple font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            TRY SSO
          </button>

          <button className="px-10 py-5 border-2 border-white text-white font-bold text-[15px] rounded-[4px] hover:bg-white hover:text-slack-purple transition-all uppercase tracking-widest">
            CONTACT SALES
          </button>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white rounded-t-[100%] translate-y-1/2"/>

    </section>
  );
};

export default function SSO(){

  return (

    <div className="min-h-screen px-20 bg-white selection:bg-slack-purple selection:text-white">

      <main>

        <Hero/>

        <FeatureSection
          label="ENTERPRISE LOGIN"
          title="One secure login for all applications."
          description="Single Sign-On allows users to access multiple enterprise systems using one identity."
          linkText="Learn more"
          imageSrc="https://picsum.photos/seed/sso1/800/500"
          bgColor="bg-blue-500"
        />

        <FeatureSection
          label="IDENTITY MANAGEMENT"
          title="Centralized authentication control."
          description="Manage authentication and user access across your organization securely."
          linkText="Discover features"
          imageSrc="https://picsum.photos/seed/sso2/800/500"
          bgColor="bg-green-500"
          reverse={true}
        />

        <FeatureSection
          label="SECURITY"
          title="Enterprise-grade login protection."
          description="Protect company systems with strong authentication and identity verification."
          linkText="Contact our team"
          imageSrc="https://picsum.photos/seed/sso3/800/500"
          bgColor="bg-yellow-500"
        />

        <QuoteSection/>
        <TemplateShowcase/>
        <FAQSection/>
        <BottomCTA/>

      </main>

    </div>

  );
}