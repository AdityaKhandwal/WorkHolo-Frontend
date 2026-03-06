import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  ChevronDown, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Music2,
  Lock,
  Layers,
  MessageSquare,
  ChevronRight,
  Plus,
  Minus
} from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 py-4">
      <div className="slack-container flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-1">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" 
              alt="Slack" 
              className="w-8 h-8"
              referrerPolicy="no-referrer"
            />
            <span className="text-2xl font-black tracking-tighter">slack</span>
            <span className="text-[10px] font-bold text-gray-500 mt-2">from Salesforce</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-6">
            {['Features', 'Solutions', 'Enterprise', 'Resources', 'Pricing'].map((item) => (
              <button key={item} className="flex items-center gap-1 text-sm font-bold hover:text-slack-blue transition-colors">
                {item} <ChevronDown size={14} />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden sm:block hover:text-slack-blue transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden sm:block text-sm font-bold hover:text-slack-blue transition-colors">
            Sign in
          </button>
          <button className="hidden md:block border-2 border-slack-purple text-slack-purple px-4 py-2 rounded-md font-bold text-xs tracking-widest uppercase hover:bg-slack-purple hover:text-white transition-all">
            REQUEST A DEMO
          </button>
          <button className="bg-slack-purple text-white px-4 py-2 rounded-md font-bold text-xs tracking-widest uppercase hover:bg-slack-purple-hover transition-colors">
            GET STARTED
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="bg-slack-beige pt-16 pb-24 overflow-hidden">
      <div className="slack-container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
            Simple chat for serious work
          </h1>
          <p className="text-lg mb-8 max-w-lg">
            Put your typing to good use. Efficient, organised team chat helps you and your team work better together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary">GET STARTED</button>
            <button className="btn-secondary bg-transparent">TALK TO SALES</button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] lg:h-[500px]"
        >
          {/* Collage of faces and bubbles */}
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl z-10">
            <img src="https://picsum.photos/seed/face1/300/300" alt="Person" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl z-10">
            <img src="https://picsum.photos/seed/face2/300/300" alt="Person" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full overflow-hidden border-8 border-pink-500 shadow-2xl z-20">
            <img src="https://picsum.photos/seed/face3/400/400" alt="Person" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          
          {/* Chat Bubbles */}
          <div className="absolute top-4 right-0 bg-white p-4 rounded-2xl shadow-lg z-30 max-w-[200px]">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-blue-500 rounded-sm flex items-center justify-center text-[10px] text-white font-bold">W</div>
              <span className="text-[10px] text-gray-500">Document from OneDrive</span>
            </div>
            <p className="text-sm font-bold">Here's the plan for Q3.</p>
          </div>

          <div className="absolute bottom-20 left-0 bg-yellow-400 p-3 rounded-full shadow-lg z-30 px-6">
            <p className="text-sm font-bold">Added some comments!</p>
          </div>

          <div className="absolute bottom-1/4 right-0 bg-cyan-400 p-3 rounded-full shadow-lg z-30 px-6">
            <p className="text-sm font-bold">Looks good!</p>
          </div>

          <div className="absolute top-1/3 left-0 bg-white p-2 rounded-full shadow-lg z-30 flex items-center gap-2 px-4">
            <span className="text-lg">👀</span>
            <span className="text-sm font-bold">2</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionCommunication = () => {
  return (
    <section className="bg-slack-beige py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="bg-[#1a1d21] p-4 flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
          </div>
          <div className="flex h-[400px]">
            <div className="w-1/3 bg-[#1a1d21] border-r border-gray-700 p-4">
              <div className="text-white font-bold mb-4 flex items-center justify-between">
                A1 Marketing <ChevronDown size={14} />
              </div>
              <div className="space-y-2">
                <div className="text-gray-400 text-xs uppercase font-bold">Channels</div>
                {['announcements', 'cs-marketing', 'cs-sales', 'feedback', 'product', 'proj-billing', 'proj-vouchers', 'team-cs'].map((ch, i) => (
                  <div key={ch} className={`text-sm py-1 px-2 rounded cursor-pointer ${i === 7 ? 'bg-slack-blue text-white' : 'text-gray-400 hover:bg-gray-800'}`}>
                    # {ch}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="flex gap-3">
                <img src="https://picsum.photos/seed/user1/40/40" className="w-10 h-10 rounded" alt="User" referrerPolicy="no-referrer" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm">Sandeep Mishra</span>
                    <span className="text-xs text-gray-500">12:35</span>
                  </div>
                  <p className="text-sm">Hey <span className="text-slack-blue">@channel</span>, quick update: Q4 proposal is done! Let me know if I've missed anything.</p>
                  <div className="mt-2 border border-gray-200 rounded-lg p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded flex items-center justify-center text-emerald-600">
                      <Layers size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Q4 A1 Sites Proposal</div>
                      <div className="text-[10px] text-gray-500">Spreadsheet from Google Drive</div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <div className="bg-gray-100 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">👀 5</div>
                    <div className="bg-gray-100 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">🙌 2</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <img src="https://picsum.photos/seed/user2/40/40" className="w-10 h-10 rounded" alt="User" referrerPolicy="no-referrer" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm">Fathima Parveen</span>
                    <span className="text-xs text-gray-500">12:35</span>
                  </div>
                  <p className="text-sm">Brilliant work here, <span className="text-slack-blue">@Sandeep Mishra</span>. I reckon you can probably cut my timeline down by a couple of weeks.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Choose the communication style that works for you
          </h2>
          <p className="text-lg text-gray-700">
            Collaboration isn't limited to just text. Use voice, video and more to help get your message across.
          </p>
        </div>
      </div>
    </section>
  );
};

const SectionConnect = () => {
  return (
    <section className="bg-white py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Connect with people wherever they're working
          </h2>
          <p className="text-lg text-gray-700">
            Bring everyone in your organisation together with a place to communicate and collaborate. From one-to-ones to team chats, you'll get the in-office feeling from anywhere you work.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
            <span className="font-black">#support-status</span>
          </div>
          <div className="p-6 space-y-8">
            <div className="flex gap-3">
              <img src="https://picsum.photos/seed/user3/40/40" className="w-10 h-10 rounded" alt="User" referrerPolicy="no-referrer" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm">Madhu Sharma</span>
                  <span className="text-xs text-gray-500">15:24</span>
                </div>
                <div className="mt-1">
                  <div className="font-bold text-sm">Yesterday</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Bank holiday here in Scotland!</li>
                  </ul>
                  <div className="font-bold text-sm mt-3">Today</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Voucher code audit</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <img src="https://picsum.photos/seed/user4/40/40" className="w-10 h-10 rounded" alt="User" referrerPolicy="no-referrer" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm">Faisal Hasan</span>
                  <span className="text-xs text-gray-500">15:24</span>
                </div>
                <div className="mt-1">
                  <div className="font-bold text-sm">Yesterday</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Not a bank holiday, apparently</li>
                    <li>Field marketing survey results</li>
                  </ul>
                  <div className="font-bold text-sm mt-3">Today</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Wrap-up for findings from yesterday</li>
                    <li>Analytics review</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="border border-gray-300 rounded p-2 text-sm text-gray-400">
              Message #support-status
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SectionIntegrations = () => {
  return (
    <section className="bg-white py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div className="grid gap-4">
          {[
            { name: 'Google Drive', category: 'Productivity', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
            { name: 'Salesforce (Legacy)', category: 'Customer Support', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
            { name: 'Asana', category: 'Productivity', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Asana_logo.svg' },
            { name: 'Mystery App', category: 'Customer Support', icon: 'https://picsum.photos/seed/app/40/40' },
          ].map((app) => (
            <div key={app.name} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
              <img src={app.icon} alt={app.name} className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
              <div>
                <div className="font-black text-sm">{app.name}</div>
                <div className="text-xs text-gray-500">{app.category}</div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Bring context into the conversation
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Get important updates, discuss them and take action – all without switching tabs. By connecting other work tools to Slack, you can have richer, more informed conversations.
          </p>
          <a href="#" className="text-slack-blue font-bold flex items-center gap-2 hover:underline">
            See the Slack Marketplace <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

const SectionSecurity = () => {
  return (
    <section className="bg-white py-24 border-t border-gray-100">
      <div className="slack-container text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
          Chat securely with open or private communication
        </h2>
        <p className="text-lg text-gray-700 max-w-4xl mx-auto">
          Most chat in Slack happens in channels – open, organised spaces for messages, files, tools and people – but you can always find a place to communicate with private channels and direct messages.
        </p>
      </div>
      <div className="slack-container grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-slack-dark">
            <Lock size={24} />
          </div>
          <h3 className="text-xl font-black">Organise conversations</h3>
          <p className="text-gray-600">
            You can name and organise your channels by project, client or whatever makes sense for you and your company. Every conversation has a home and a place to move forward.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-slack-dark">
            <Layers size={24} />
          </div>
          <h3 className="text-xl font-black">Put your work history to work</h3>
          <p className="text-gray-600">
            Work smarter by referring to your private messages or open conversations in channels across your company, all of which are automatically saved and searchable.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-slack-dark">
            <MessageSquare size={24} />
          </div>
          <h3 className="text-xl font-black">Always at your fingertips</h3>
          <p className="text-gray-600">
            Stay up to date on all your conversations and keep them going from anywhere with dedicated Slack apps for desktop or mobile.
          </p>
        </div>
      </div>
    </section>
  );
};

const SectionBlog = () => {
  const cards = [
    {
      label: 'Blog',
      title: 'Slack essentials: Getting the most out of messaging',
      image: 'https://picsum.photos/seed/blog1/600/400',
      link: 'READ STORY'
    },
    {
      label: 'Slack tutorials',
      title: 'Slack 101: Find and start conversations',
      image: 'https://picsum.photos/seed/blog2/600/400',
      link: 'LEARN MORE'
    },
    {
      label: 'Blog',
      title: 'The ins and outs of working in Slack channels',
      image: 'https://picsum.photos/seed/blog3/600/400',
      link: 'READ STORY'
    }
  ];

  return (
    <section className="bg-[#f5f5f5] py-24">
      <div className="slack-container text-center mb-12">
        <h2 className="text-4xl font-black">Take a closer look at messaging in Slack</h2>
      </div>
      <div className="slack-container grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-4 flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer group">
            <img src={card.image} alt={card.title} className="w-full aspect-[3/2] object-cover mb-4" referrerPolicy="no-referrer" />
            <div className="text-xs text-gray-500 mb-2">{card.label}</div>
            <h3 className="text-xl font-black mb-auto leading-tight">{card.title}</h3>
            <div className="mt-8 flex items-center justify-between text-slack-blue font-bold text-xs tracking-widest">
              {card.link}
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Why is Slack better than email?",
      a: "Slack brings all your communication together in one place, making it easier to find information, collaborate in real-time, and keep everyone on the same page without the clutter of long email chains."
    },
    {
      q: "Are Slack direct messages private?",
      a: "Yes, direct messages are private conversations between you and the other participants. They are not visible to other members of your workspace unless you choose to share them."
    },
    {
      q: "How do I message someone outside my company?",
      a: "Slack Connect allows you to work with people outside your company in a secure and collaborative environment. You can invite them to a shared channel or start a direct message."
    }
  ];

  return (
    <section className="flex justify-center bg-white py-24">
      <div className="slack-container max-w-3xl">
        <h2 className="text-5xl font-black text-center mb-16">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-200">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-slack-blue transition-colors"
              >
                <span className="text-xl font-black">{faq.q}</span>
                {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-600">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BottomHero = () => {
  return (
    <section className="relative bg-slack-purple py-32 overflow-hidden">
      {/* Curved top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113,2,1200,46.29V0Z"></path>
        </svg>
      </div>
      
      <div className="slack-container text-center relative z-10">
        <h2 className="text-4xl lg:text-6xl font-black text-white mb-12">Choose a better way to work</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-white">GET STARTED</button>
          <button className="btn-outline-white">TALK TO SALES</button>
        </div>
      </div>
    </section>
  );
};


export default function DirectMessaging() {
  return (
    <div className="flex flex-col justify-center min-h-screen p-20 bg-white selection:bg-slack-blue/30">
      <Hero />
      <SectionCommunication />
      <SectionConnect />
      <SectionIntegrations />
      <SectionSecurity />
      <SectionBlog />
      <FAQ />
      <BottomHero />
    </div>
  );
}
