import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { 
  ChevronDown, 
  Search, 
  Globe, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Mic, 
  Video, 
  Monitor,
  Play,
  X,
  Plus,
  Download,
  Stethoscope,
  Calendar,
  HeartPulse,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-gray-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-[22px] font-bold text-[#1d1d1d] group-hover:text-brand transition-colors">
          {question}
        </span>
        <ChevronDown 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={24} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-[18px] text-gray-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function HealthAndLifeSciences() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-16 pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[14px] font-bold tracking-widest uppercase mb-6 block text-brand">HEALTH & LIFE SCIENCES</span>
            <h1 className="text-[54px] md:text-[64px] font-extrabold leading-[1.1] mb-8 tracking-tight">
              Elevate patient care with seamless communication
            </h1>
            <p className="text-[20px] text-gray-600 mb-10 leading-relaxed max-w-[500px]">
              Streamline appointment confirmations, patient support, and reminder calls with our intelligent dialer platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-brand text-white rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-brand-hover transition-all">
                Get Started
              </button>
              <button className="px-8 py-4 border-2 border-brand text-brand rounded-md text-[15px] font-bold tracking-widest uppercase hover:bg-gray-50 transition-all">
                Talk to Sales
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/healthcare-hero/800/600" 
              alt="Healthcare Communication Illustration" 
              className="w-full h-auto rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center text-white">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <p className="font-bold">Appointment Confirmed</p>
                  <p className="text-sm text-gray-500">Patient notified • Just now</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature 1: Patient Support */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="bg-brand rounded-3xl aspect-square flex items-center justify-center p-12 relative overflow-hidden">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full max-w-[400px] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?u=doctor" alt="Doctor" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                  <span className="text-white font-bold">Connecting support...</span>
                </div>
                <button className="bg-white text-brand px-4 py-2 rounded-lg font-bold text-sm">Active</button>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Real-time Patient Support
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
              Connect patients with healthcare providers instantly. Record and track support calls to ensure the highest quality of care and patient satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Feature 2: Appointment Reminders */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="order-2 lg:order-1">
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Automated Appointment Reminders
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed mb-10">
              Reduce no-shows by up to 40% with automated reminder calls and SMS. Sync with your clinic's schedule effortlessly to keep your practice running smoothly.
            </p>
            <div className="border-t-2 border-brand pt-8">
              <div className="text-[72px] font-extrabold text-brand leading-none mb-2">40%</div>
              <p className="text-[18px] font-bold">Reduction in missed appointments using automated reminders</p>
              <p className="text-[12px] text-gray-400 mt-6">
                * Based on internal healthcare efficiency studies, HealthConnect Data, October 2024.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 border-[12px] border-brand/20 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/healthcare-sync/800/600" 
              alt="Healthcare Schedule UI" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Secure & Compliant */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div className="border-[12px] border-brand/30 rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-white p-6">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-bold text-lg"># patient-care-logs</span>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <ShieldCheck size={16} /> <Mic size={16} /> <Video size={16} /> <Monitor size={16} />
                </div>
              </div>
              <div className="flex gap-4">
                <img src="https://i.pravatar.cc/100?u=nurse" alt="Nurse" className="w-10 h-10 rounded-lg" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">Nurse Sarah</span>
                    <span className="text-xs text-gray-400">Call Log • Just now</span>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white cursor-pointer">
                      <Play size={20} fill="white" />
                    </div>
                    <div className="flex-1 h-1 bg-gray-300 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-2/3 bg-brand rounded-full" />
                    </div>
                    <span className="text-sm font-bold">1.5x</span>
                  </div>
                  <p className="mt-4 text-sm text-gray-600">
                    Patient support call completed regarding post-op recovery. <span className="text-brand font-bold cursor-pointer">View medical notes</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-[44px] font-extrabold leading-[1.1] mb-6 tracking-tight">
              Secure & Compliant Communication
            </h2>
            <p className="text-[18px] text-gray-600 leading-relaxed">
              Maintain HIPAA compliance while managing patient data. Assign specific access roles to medical staff and administrators to ensure data privacy.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-32">
        <div className="max-w-[1200px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-20">
          <div>
            <blockquote className="text-[32px] md:text-[38px] font-light italic leading-tight mb-12 text-[#1d1d1d]">
              ‘Our patient engagement has transformed since implementing HealthConnect. The automated reminders have significantly reduced missed appointments and improved clinic efficiency.’
            </blockquote>
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <HeartPulse className="text-brand" size={32} />
                <span className="text-2xl font-bold">HealthConnect</span>
              </div>
              <p className="font-bold text-[18px]">Dr. Michael Chen</p>
              <p className="text-gray-600">Chief of Patient Services, Metro Health</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-brand/10 rounded-full aspect-square w-full max-w-[500px] mx-auto flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Stethoscope className="w-64 h-64 text-brand" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-8">
          <h2 className="text-[44px] font-extrabold text-center mb-16 tracking-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-0">
            <FAQItem 
              question="How does HealthConnect improve patient communication?"
              answer="By providing automated reminders and a streamlined support system, HealthConnect ensures patients stay informed and connected to their providers, reducing confusion and missed care opportunities."
            />
            <FAQItem 
              question="Is the platform HIPAA compliant?"
              answer="Yes, our platform is built with security as a priority, ensuring all patient data and communications meet healthcare compliance standards through end-to-end encryption and strict access controls." 
            />
            <FAQItem 
              question="Can I integrate my existing clinic schedule?"
              answer="Absolutely. HealthConnect is designed to sync with major healthcare scheduling systems (EHR/EMR) for seamless appointment management and real-time updates."
            />
            <FAQItem 
              question="What kind of support do you offer for patients?"
              answer="We provide multi-channel support including voice calls, SMS, and secure video consultations to meet patients wherever they are, ensuring accessible healthcare for everyone."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
