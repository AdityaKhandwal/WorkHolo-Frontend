import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  ChevronDown, 
  X, 
  PlayCircle, 
  ArrowRight, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  Music2,
  Filter
} from 'lucide-react';

// --- Types ---
interface EventCardProps {
  image: string;
  title: string;
  description?: string;
  type: 'On-demand' | 'Virtual' | 'Live';
  date?: string;
  isFeatured?: boolean;
}

// --- Mock Data ---
const FEATURED_EVENTS: EventCardProps[] = [
  {
    image: "https://picsum.photos/seed/slack1/800/600",
    title: "Notify teammates using @mentions",
    description: "When you type @username in a message, the mentioned user instantly receives a notification.",
    type: 'Live',
    date: 'NEW',
    isFeatured: true
  },
  {
    image: "https://picsum.photos/seed/slack2/400/300",
    title: "Mention teammates in group chats",
    description: "Use mentions in channels or groups to quickly notify the right people.",
    type: 'On-demand'
  },
  {
    image: "https://picsum.photos/seed/slack3/400/300",
    title: "Stay updated with smart notifications",
    description: "Notifications ensure that important mentions are never missed.",
    type: 'On-demand'
  }
];

const BROWSE_EVENTS: EventCardProps[] = [
  {
    image: "https://picsum.photos/seed/slack4/400/300",
    title: "Mention a teammate in a message",
    description: "Type @ followed by the username to notify a teammate instantly.",
    type: 'Live'
  },
  {
    image: "https://picsum.photos/seed/slack5/400/300",
    title: "Channel mentions",
    description: "Use @channel to notify everyone in a channel about important updates.",
    type: 'Live'
  },
  {
    image: "https://picsum.photos/seed/slack6/400/300",
    title: "@here mentions",
    description: "Notify only the active members currently online in the conversation.",
    type: 'Live'
  },
  {
    image: "https://picsum.photos/seed/slack7/400/300",
    title: "Direct message notifications",
    description: "When someone mentions you in a direct message, you receive an instant alert.",
    type: 'Live'
  },
  {
    image: "https://picsum.photos/seed/slack8/400/300",
    title: "Smart notification controls",
    description: "Customize which mentions trigger notifications.",
    type: 'Live'
  },
  {
    image: "https://picsum.photos/seed/slack9/400/300",
    title: "Never miss important mentions",
    description: "All mentions are highlighted so you can quickly respond.",
    type: 'Live'
  }
];

// --- Components ---

const Banner = () => {
  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) return null;

  return (
    <div className="bg-slack-blue text-white py-3 px-4 relative flex items-center justify-center text-sm md:text-base font-medium">
      <p className="text-center pr-8">
        Mention teammates instantly using @mentions and notify them in real time. <a href="#" className="underline font-bold hover:no-underline">Register for free on Salesforce+</a> →
      </p>
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute right-4 hover:bg-white/10 p-1 rounded-full transition-colors"
      >
        <X size={20} />
      </button>
    </div>
  );
};


const EventCard = ({ image, title, description, type, date, isFeatured }: EventCardProps) => {
  if (isFeatured) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16">
        <div className="rounded-xl overflow-hidden shadow-sm">
          <img src={image} alt={title} className="w-full aspect-[16/10] object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="pt-4">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-slack-blue text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{date}</span>
            <span className="text-slack-gray text-sm font-medium">Virtual</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-[1.1] mb-4 tracking-tight">{title}</h2>
          <p className="text-xl text-slack-gray mb-8">{description}</p>
          <button className="bg-slack-purple text-white font-bold px-8 py-4 rounded-md text-sm hover:bg-[#7C5CFF] transition-colors uppercase tracking-widest">
            Learn More
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="flex flex-col h-full group cursor-pointer"
    >
      <div className="rounded-lg overflow-hidden mb-4 aspect-[16/9]">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
      </div>
      <div className="flex items-center gap-2 text-slack-gray text-sm mb-3">
        <PlayCircle size={18} className="text-slack-blue" />
        <span className="font-medium">{type}</span>
      </div>
      <h3 className="text-xl font-black leading-tight mb-3 group-hover:text-slack-blue transition-colors line-clamp-3">{title}</h3>
      {description && <p className="text-slack-gray text-[15px] mb-4 line-clamp-3">{description}</p>}
      <div className="mt-auto">
        <button className="text-slack-blue font-bold text-[15px] flex items-center gap-1 group-hover:underline">
          View Details <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default function Mentions() {
  return (
    <div className="min-h-screen px-20 bg-white">
      <Banner />
      <main>
        {/* Hero Section */}
        <section className=" pb-12">
          <div className="slack-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Mentions & Notifications</h1>
                <p className="text-xl md:text-2xl text-slack-gray max-w-2xl">
                  Mention teammates in conversations using @username and they will instantly receive a notification so they never miss important messages.
                </p>
              </div>
              <button className="flex items-center gap-2 border border-slack-purple text-slack-purple font-bold px-6 py-3 rounded-md text-sm hover:bg-slack-purple/5 transition-colors uppercase tracking-widest whitespace-nowrap">
                Filter Content <Filter size={18} />
              </button>
            </div>

            {/* Featured Section */}
            <div className="mb-20">
              <EventCard {...FEATURED_EVENTS[0]} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <EventCard {...FEATURED_EVENTS[1]} />
                <EventCard {...FEATURED_EVENTS[2]} />
              </div>
            </div>

            {/* Browse Section */}
            <div className="pt-16 border-t border-gray-100">
              <h2 className="text-3xl md:text-4xl font-black mb-12 tracking-tight">Explore how mentions and notifications work</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 mb-16">
                {BROWSE_EVENTS.map((event, idx) => (
                  <EventCard key={idx} {...event} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-4 mb-24">
                <button className="w-10 h-10 flex items-center justify-center font-bold text-slack-blue border-b-2 border-slack-blue">1</button>
                <button className="w-10 h-10 flex items-center justify-center font-bold hover:bg-gray-100 rounded-md transition-colors">2</button>
                <button className="w-10 h-10 flex items-center justify-center font-bold hover:bg-gray-100 rounded-md transition-colors">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        
      </main>
    </div>
  );
}
