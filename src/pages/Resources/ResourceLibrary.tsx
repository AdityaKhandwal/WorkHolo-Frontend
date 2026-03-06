import { ArrowRight, BookOpen, ChevronDown, Lock, MessageSquare, Play, Settings, Shield, Users, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            RESOURCES LIBRARY
          </p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Master your workspace with WorkHolo.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Explore our comprehensive guides and documentation to unlock the full potential of WorkHolo features. From setup to advanced security.
          </p>
          <button className="px-8 py-4 bg-brand text-white font-bold text-[15px] rounded-[4px] hover:bg-brand-dark transition-all uppercase tracking-widest cursor-pointer">
            EXPLORE GUIDES
          </button>
        </div>

        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img
              src="https://picsum.photos/seed/workholo-hero/800/600"
              alt="WorkHolo Platform"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <Play fill="#7C5CFF" size={32} className="ml-1 text-brand" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureSection = ({
  label,
  title,
  description,
  linkText,
  imageSrc,
  bgColor,
  reverse = false,
}: any) => {
  return (
    <section className="py-20 overflow-hidden">
      <div
        className={`container-custom grid lg:grid-cols-2 gap-20 items-center ${reverse ? "lg:flex-row-reverse" : ""}`}
      >
        <div className={`${reverse ? "lg:order-2" : ""}`}>
          <p className="text-[13px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            {label}
          </p>

          <h2 className="text-[36px] lg:text-[44px] font-black leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>

          <p className="text-[18px] text-gray-700 mb-8 leading-relaxed">
            {description}
          </p>

          <a
            href="#"
            className="flex items-center gap-2 text-brand font-bold hover:underline group"
          >
            {linkText}
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        <div className={`relative ${reverse ? "lg:order-1" : ""}`}>
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full ${bgColor} opacity-20 -z-10`}
          />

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
          <span className="text-[40px] font-black italic tracking-tighter text-brand">
            WorkHolo
          </span>
        </div>

        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          "WorkHolo has completely streamlined our organizational structure. The transition from registration to creating our first team was seamless."
        </blockquote>

        <div>
          <p className="font-bold text-[18px]">Marcus Thorne</p>

          <p className="text-gray-600">Director of Operations, Nexus Corp</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState("User Management");

  const tabs = [
    "User Management",
    "User Settings",
    "Productivity",
    "Security",
  ];

  const content: Record<string, { title: string; description: string; list: string[] }> = {
    "User Management": {
      title: "Role-Based Access Control",
      description: "Manage your organization's hierarchy with precision. Control who sees what and who can perform critical actions.",
      list: ["Role-based access control", "Managing permissions", "Organization hierarchy"],
    },
    "User Settings": {
      title: "Personalize Your Experience",
      description: "Tailor WorkHolo to your preferences. Update your profile and adjust the interface to match your workflow.",
      list: ["Editing profile information", "Changing interface preferences", "Notification settings"],
    },
    "Productivity": {
      title: "Track and Optimize",
      description: "Get insights into your working patterns. View durations and login history to maintain a healthy balance.",
      list: ["Viewing working durations", "Login history tracking", "Activity monitoring"],
    },
    "Security": {
      title: "Enterprise-Grade Protection",
      description: "Keep your data safe with robust security features. Manage sessions and passwords with ease.",
      list: ["Changing password", "Managing login sessions", "Browser notifications"],
    },
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">
            Advanced platform features
          </h2>

          <p className="text-[18px] text-gray-600">
            Deep dive into the tools that keep your organization secure and productive.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/3 border-r border-gray-100 p-8">
            <div className="flex flex-col gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-left px-6 py-4 rounded-lg font-bold transition-all cursor-pointer ${activeTab === tab ? "bg-brand text-white shadow-md" : "hover:bg-gray-50 text-gray-700"}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-12 p-6 bg-brand/5 rounded-xl">
              <h3 className="font-bold text-[18px] mb-2">{activeTab}</h3>

              <p className="text-gray-600 text-[15px] mb-4">
                {content[activeTab].description}
              </p>

              <ul className="space-y-2 mb-6">
                {content[activeTab].list.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[14px] text-gray-700">
                    <Zap size={14} className="text-brand" /> {item}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="flex items-center gap-2 text-brand font-bold hover:underline"
              >
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="lg:w-2/3 p-8 bg-brand/5">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">
              <img
                src={`https://picsum.photos/seed/workholo-tab-${activeTab}/1200/800`}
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
        className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors px-4 cursor-pointer"
      >
        <span className="text-[18px] lg:text-[20px] font-bold">{question}</span>

        {isOpen ? (
          <ChevronDown size={24} className="rotate-180 transition-transform" />
        ) : (
          <ChevronDown size={24} className="transition-transform" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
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
      question: "How do I register in WorkHolo?",
      answer:
        "Simply click the 'Get Started' button on our homepage, enter your email, and follow the verification steps to create your account.",
    },

    {
      question: "How do I create my first organization?",
      answer:
        "Once logged in, navigate to the dashboard and select 'Create Organization'. You'll be prompted to enter a name and invite initial team members.",
    },

    {
      question: "Can I manage multiple teams?",
      answer:
        "Yes, WorkHolo allows you to create multiple teams and channels within a single organization for better structured communication.",
    },

    {
      question: "How do I manage user permissions?",
      answer:
        "Organization admins can access the 'User Management' panel to assign roles and specific permissions to each member.",
    },
  ];

  return (
    <section className="py-24 bg-white">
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

const BottomCTA = () => {
  return (
    <section className="py-32 bg-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 mix-blend-overlay" />

      <div className="container-custom text-center relative z-10">
        <h2 className="text-[48px] lg:text-[64px] font-black mb-12 tracking-tight">
          Ready to optimize your workflow?
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-5 bg-white text-brand font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest cursor-pointer">
            GET STARTED
          </button>

          <button className="px-10 py-5 border-2 border-white text-white font-bold text-[15px] rounded-[4px] hover:bg-white hover:text-brand transition-all uppercase tracking-widest cursor-pointer">
            BOOK A DEMO
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white rounded-t-[100%] translate-y-1/2" />
    </section>
  );
};

export default function ResourcesLibrary() {
  return (
    <div className="min-h-screen px-20 bg-white selection:bg-brand selection:text-white">
      <main>
        <Hero />

        <FeatureSection
          label="GETTING STARTED"
          title="How to register and set up WorkHolo."
          description="Learn how to register your account, login securely, and create your first organization to start collaborating with your team."
          linkText="Setup Guide"
          imageSrc="https://picsum.photos/seed/workholo-getting-started/800/500"
          bgColor="bg-brand"
        />

        <FeatureSection
          label="TEAM COLLABORATION"
          title="Creating teams and channels."
          description="Structure your workspace by creating dedicated teams and channels. Invite members and start building your community."
          linkText="Collaboration Guide"
          imageSrc="https://picsum.photos/seed/workholo-collab/800/500"
          bgColor="bg-brand"
          reverse={true}
        />

        <FeatureSection
          label="COMMUNICATION"
          title="Direct messaging and preferences."
          description="Master communication with direct messaging between team members and manage your notification preferences for focus."
          linkText="Communication Tips"
          imageSrc="https://picsum.photos/seed/workholo-comm/800/500"
          bgColor="bg-brand"
        />

        <QuoteSection />
        <TemplateShowcase />
        <FAQSection />
        <BottomCTA />
      </main>
    </div>
  );
}
