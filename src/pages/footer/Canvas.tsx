import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { 
  ChevronDown, 
  ArrowRight, 
  Play
} from 'lucide-react';


const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-[540px]">
          <p className="text-[14px] font-bold uppercase tracking-widest text-gray-500 mb-4">
            COLLABORATIVE WORKSPACE
          </p>
          <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
            Create, collaborate, and organize in Canvas.
          </h1>
          <p className="text-[18px] lg:text-[20px] text-gray-700 mb-8 leading-relaxed">
            A unified space for your team's notes, tasks, and visual boards. Bring your ideas to life with real-time collaboration and seamless organization.
          </p>
          <button className="px-8 py-4 bg-canvas-primary text-white font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            GET STARTED WITH CANVAS
          </button>
        </div>

        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
            <img 
              src="https://picsum.photos/seed/canvas-hero/800/600" 
              alt="Canvas Collaboration System"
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

          <a href="#" className="flex items-center gap-2 text-canvas-primary font-bold hover:underline group">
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
            CanvasFlow
          </span>
        </div>

        <blockquote className="text-[24px] lg:text-[32px] font-medium italic leading-snug mb-8 text-gray-800">
          'Canvas has completely transformed how our team brainstorms and executes on complex projects.'
        </blockquote>

        <div>
          <p className="font-bold text-[18px]">
            Sarah Chen
          </p>

          <p className="text-gray-600">
            Product Lead, Creative Studio
          </p>
        </div>

      </div>

    </section>
  );
};

const TemplateShowcase = () => {

  const [activeTab, setActiveTab] = useState('Whiteboarding');

  const tabs = [
    'Whiteboarding',
    'Documentation',
    'Project Planning',
    'Team Sync'
  ];

  return (
    <section className="py-24 bg-gray-50">

      <div className="container-custom">

        <div className="text-center mb-16">

          <h2 className="text-[44px] font-black mb-4 tracking-tight">
            Everything your team needs to build together
          </h2>

          <p className="text-[18px] text-gray-600">
            A powerful workspace designed for modern collaboration.
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">

          <div className="lg:w-1/3 border-r border-gray-100 p-8">

            <div className="flex flex-col gap-4">

              {tabs.map((tab) => (

                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-left px-6 py-4 rounded-lg font-bold transition-all ${activeTab === tab ? 'bg-canvas-primary text-white shadow-md' : 'hover:bg-gray-50 text-gray-700'}`}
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

                {activeTab === 'Whiteboarding' && "Visualize your ideas on an infinite canvas with real-time team interaction."}

                {activeTab === 'Documentation' && "Create rich, collaborative documents that keep everyone on the same page."}

                {activeTab === 'Project Planning' && "Organize tasks and track progress visually with integrated project tools."}

                {activeTab === 'Team Sync' && "Keep your team aligned with shared workspaces and instant updates."}

              </p>

              <a href="#" className="flex items-center gap-2 text-canvas-primary font-bold hover:underline">
                Learn more <ArrowRight size={16}/>
              </a>

            </div>

          </div>

          <div className="lg:w-2/3 p-8 bg-blue-50/30">

            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden h-full min-h-[400px]">

              <img
                src={`https://picsum.photos/seed/canvas-template-${activeTab}/1200/800`}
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
      question:"What is Canvas?",
      answer:"Canvas is a collaborative workspace where teams can create notes, manage tasks, and brainstorm on visual boards."
    },

    {
      question:"Does it support real-time collaboration?",
      answer:"Yes. Every change made on a canvas is instantly visible to all team members."
    },

    {
      question:"Can I import data from other tools?",
      answer:"Yes. Canvas supports importing from popular documentation and project management platforms."
    },

    {
      question:"Is there a mobile version?",
      answer:"Canvas is fully responsive and accessible from any device through your web browser."
    },

    {
      question:"How secure is my data?",
      answer:"We use enterprise-grade encryption and security protocols to ensure your data is always protected."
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
    <section className="py-32 bg-canvas-primary text-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-10 mix-blend-overlay"/>

      <div className="container-custom text-center relative z-10">

        <h2 className="text-[48px] lg:text-[64px] font-black mb-12 tracking-tight">
          Start building on your canvas today
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button className="px-10 py-5 bg-white text-canvas-primary font-bold text-[15px] rounded-[4px] hover:bg-opacity-90 transition-all uppercase tracking-widest">
            TRY CANVAS
          </button>

          <button className="px-10 py-5 border-2 border-white text-white font-bold text-[15px] rounded-[4px] hover:bg-white hover:text-canvas-primary transition-all uppercase tracking-widest">
            CONTACT SALES
          </button>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-white rounded-t-[100%] translate-y-1/2"/>

    </section>
  );
};

export default function Canvas(){

  return (

    <div className="min-h-screen px-20 bg-white selection:bg-canvas-primary selection:text-white">

      <main>

        <Hero/>

        <FeatureSection
          label="VISUAL BOARDS"
          title="Visualize your ideas on a shared canvas."
          description="Drag and drop elements, create mind maps, and brainstorm with your team in real-time."
          linkText="Learn more"
          imageSrc="https://picsum.photos/seed/canvas1/800/500"
          bgColor="bg-blue-500"
        />

        <FeatureSection
          label="NOTE TAKING"
          title="Rich, collaborative notes for every project."
          description="Capture thoughts, format with ease, and keep everyone on the same page with shared documents."
          linkText="Discover features"
          imageSrc="https://picsum.photos/seed/canvas2/800/500"
          bgColor="bg-green-500"
          reverse={true}
        />

        <FeatureSection
          label="TASK MANAGEMENT"
          title="Organize tasks and track progress visually."
          description="Transform notes into actionable tasks and manage workflows directly within your workspace."
          linkText="Contact our team"
          imageSrc="https://picsum.photos/seed/canvas3/800/500"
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
