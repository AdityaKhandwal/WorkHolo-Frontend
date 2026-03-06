import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            INTELLIGENT CALLING
          </p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Accelerate your sales with smart technology.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            Empower your team with automated dialing, deep CRM integrations, and
            real-time call analytics. Built for modern SaaS sales and support
            teams.
          </p>
          <button className="px-8 py-4 bg-brand text-white font-bold text-[15px] rounded-[4px] hover:bg-brand-dark transition-all uppercase tracking-widest cursor-pointer">
            EXPLORE PLATFORM
          </button>
        </div>

        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img
              src="https://picsum.photos/seed/tech-hero/800/600"
              alt="Technology Platform"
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
            TechDial
          </span>
        </div>

        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          "The automated dialing and CRM sync have doubled our team's outbound
          capacity while improving data accuracy."
        </blockquote>

        <div>
          <p className="font-bold text-[18px]">Sarah Chen</p>

          <p className="text-gray-600">VP of Sales, CloudScale</p>
        </div>
      </div>
    </section>
  );
};

const TemplateShowcase = () => {
  const [activeTab, setActiveTab] = useState("SaaS Sales");

  const tabs = [
    "SaaS Sales",
    "Customer Support",
    "Demo Scheduling",
    "Enterprise",
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-black mb-4 tracking-tight">
            Built for high-performance teams
          </h2>

          <p className="text-[18px] text-gray-600">
            Tailored solutions for every stage of your customer lifecycle.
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
                {activeTab === "SaaS Sales" &&
                  "Empower sales reps with automated dialing and real-time CRM updates."}

                {activeTab === "Customer Support" &&
                  "Provide world-class support with integrated call history and analytics."}

                {activeTab === "Demo Scheduling" &&
                  "Automate the transition from cold call to scheduled demonstration."}

                {activeTab === "Enterprise" &&
                  "Scale your communications with enterprise-grade security and compliance."}
              </p>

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
                src={`https://picsum.photos/seed/tech-tab-${activeTab}/1200/800`}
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
      question: "How does the CRM integration work?",
      answer:
        "Our platform syncs directly with Salesforce, HubSpot, and Pipedrive, automatically logging every call and recording.",
    },

    {
      question: "What analytics are available?",
      answer:
        "You get real-time insights into talk time, sentiment analysis, and conversion rates across your entire team.",
    },

    {
      question: "Can we automate our dialing process?",
      answer:
        "Yes, our automated power dialer allows reps to move through lead lists up to 3x faster than manual dialing.",
    },

    {
      question: "Is the platform secure?",
      answer:
        "We use enterprise-grade encryption and are fully SOC2 and GDPR compliant.",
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
          Ready to scale your communications?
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

export default function TechnologyPage() {
  return (
    <div className="min-h-screen px-20 bg-white selection:bg-brand selection:text-white">
      <main>
        <Hero />

        <FeatureSection
          label="CRM INTEGRATIONS"
          title="Seamlessly sync with your existing stack."
          description="Connect your CRM in minutes. Automatically log calls, recordings, and notes without leaving your workflow."
          linkText="View Integrations"
          imageSrc="https://picsum.photos/seed/tech-crm/800/500"
          bgColor="bg-brand"
        />

        <FeatureSection
          label="CALL ANALYTICS"
          title="Turn every conversation into data."
          description="Gain deep insights into your team's performance with AI-powered sentiment analysis and conversion tracking."
          linkText="Explore Analytics"
          imageSrc="https://picsum.photos/seed/tech-analytics/800/500"
          bgColor="bg-brand"
          reverse={true}
        />

        <FeatureSection
          label="AUTOMATED DIALING"
          title="Maximize your team's reach."
          description="Eliminate manual dialing and wait times. Our smart dialer ensures your reps spend more time talking to prospects."
          linkText="See the Dialer"
          imageSrc="https://picsum.photos/seed/tech-dialer/800/500"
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
