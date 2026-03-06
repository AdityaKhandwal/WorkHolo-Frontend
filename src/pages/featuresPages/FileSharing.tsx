import React, { useState } from "react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { motion } from "motion/react";

const FAQItem = ({ question, children }: { question: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-[18px] md:text-[20px] font-bold text-[#1d1c1d] group-hover:text-[#1264a3]">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={24} />
      </button>
      {isOpen && (
        <div className="pb-6 text-[16px] text-[#616061] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

export default function FileSharing() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1c1d] selection:bg-[#ecb22e] selection:text-black">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
            DOCUMENT & MEDIA SHARING
          </span>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[1.1] tracking-tight mb-6">
            Share files and media with your team seamlessly.
          </h1>
          <p className="text-[18px] md:text-[20px] text-[#1d1c1d] leading-relaxed mb-8 max-w-lg">
            Upload documents, images, or audio and keep everyone in the loop. Collaboration has never been this easy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#7C5CFF] text-white text-[15px] font-bold rounded-md hover:bg-[#611f69] transition-all">
              GET STARTED
            </button>
            <button className="px-8 py-4 border-2 border-[#7C5CFF] text-[#7C5CFF] text-[15px] font-bold rounded-md hover:border-black hover:text-black transition-all">
              TALK TO SALES
            </button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
        >
          <img
            src="https://picsum.photos/seed/fileshare-hero/1200/800"
            alt="File Sharing Interface"
            className="w-full aspect-[16/10] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Play fill="#7C5CFF" className="text-[#7C5CFF] ml-1" size={32} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature 1: Share Documents */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <img
            src="https://picsum.photos/seed/documents/800/600"
            alt="Share Documents"
            className="w-full rounded-xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
            Upload and share documents in a click.
          </h2>
          <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
            Easily upload PDFs, spreadsheets, or word files and share them with your team. Keep all your important documents in one place.
          </p>
        </div>
      </section>

      {/* Feature 2: Share Media */}
      <section className="py-24 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[13px] font-black tracking-widest uppercase text-[#616061] mb-4 block">
              MEDIA SHARING
            </span>
            <h2 className="text-[32px] md:text-[44px] font-black leading-tight mb-6">
              Share images and audio effortlessly.
            </h2>
            <p className="text-[18px] text-[#616061] leading-relaxed mb-8">
              Upload pictures, recordings, and other media files to keep your team visually and audibly informed, anytime and anywhere.
            </p>
            <button className="flex items-center gap-2 text-[#1264a3] font-bold hover:underline">
              Learn more about media sharing <ArrowRight size={18} />
            </button>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            <img
              src="https://picsum.photos/seed/media/800/600"
              alt="Media Sharing"
              className="w-full rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-[32px] md:text-[44px] font-black text-center mb-16">Frequently asked questions</h2>
        <div className="space-y-2">
          <FAQItem question="How do I share documents?">
            Click the upload button, select your file, and choose the team or channel you want to share it with.
          </FAQItem>
          <FAQItem question="Can I share images and audio?">
            Yes, you can upload photos, screenshots, or audio recordings and share them instantly with your team.
          </FAQItem>
          <FAQItem question="Are there any file size limits?">
            Yes, file size limits depend on your plan, but typical uploads support files up to 1 GB.
          </FAQItem>
          <FAQItem question="Can I organize my uploads?">
            Absolutely! You can categorize your files into folders or channels for easy access.
          </FAQItem>
          <FAQItem question="Is media sharing secure?">
            All uploads are encrypted and only accessible to team members with the correct permissions.
          </FAQItem>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-[#7C5CFF] overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute bottom-0 left-0 w-full h-[30%] bg-white rounded-[100%_100%_0_0] transform scale-x-150 translate-y-1/2"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-[40px] md:text-[56px] font-black text-white mb-12">
            Start sharing files and media with your team for free
          </h2>
          <div className="flex justify-center">
            <button className="px-10 py-5 bg-white text-[#7C5CFF] text-[15px] font-bold rounded-md hover:bg-gray-100 transition-all uppercase tracking-wider">
              GET STARTED
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}