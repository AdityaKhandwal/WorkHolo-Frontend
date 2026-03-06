import React from "react";
import { motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ShieldCheck, 
  Users, 
  Briefcase, 
  Code2, 
  ArrowRight, 
  CheckCircle2,
  Award,
  Globe,
  Zap
} from 'lucide-react';

interface CertificationCardProps {
  title: string;
  description: string;
  icon: any;
  delay: number;
  key?: React.Key;
}

const CertificationCard = ({ 
  title, 
  description, 
  icon: Icon, 
  delay 
}: CertificationCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="group relative p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-workholo/30 transition-all duration-300"
    id={`cert-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
  >
    <div className="mb-6 inline-flex p-4 rounded-2xl bg-workholo/10 text-workholo group-hover:bg-workholo group-hover:text-white transition-colors duration-300">
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-display font-bold mb-4 text-slate-900">{title}</h3>
    <p className="text-slate-600 leading-relaxed mb-6">
      {description}
    </p>
    <div className="flex items-center text-workholo font-semibold group-hover:translate-x-2 transition-transform duration-300 cursor-pointer">
      Learn more <ArrowRight size={18} className="ml-2" />
    </div>
  </motion.div>
);

export default function WorkHoloCertified() {
  const certifications = [
    {
      title: "WorkHolo Certified Partner",
      description: "Organizations certified to implement WorkHolo for businesses. Gain access to exclusive resources, co-marketing opportunities, and dedicated support to drive business growth.",
      icon: Users,
    },
    {
      title: "WorkHolo Certified Consultant",
      description: "Experts who help companies deploy and optimize WorkHolo. Master the art of workflow automation and communication strategy to deliver high-impact solutions.",
      icon: Briefcase,
    },
    {
      title: "WorkHolo Certified Developer",
      description: "Developers certified to build integrations for WorkHolo. Leverage our robust API and SDKs to create custom tools, widgets, and seamless platform connections.",
      icon: Code2,
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-workholo rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-workholo rounded-full blur-[120px]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-workholo/10 text-workholo text-sm font-bold mb-8">
                <Award size={16} />
                <span>OFFICIAL CERTIFICATION PROGRAM</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-8 tracking-tight">
                Elevate Your Expertise with <br />
                <span className="text-workholo">WorkHolo Certification</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
                Join an elite community of professionals and organizations dedicated to mastering 
                the WorkHolo ecosystem. Validate your skills, grow your business, and lead the 
                future of digital communication.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto px-8 py-4 bg-workholo text-white rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-workholo/25">
                  Start Your Journey
                </button>
                <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors">
                  View Directory
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Certification Programs Grid */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                  Choose Your Certification Path
                </h2>
                <p className="text-lg text-slate-600">
                  Whether you're a business leader, a strategic consultant, or a technical architect, 
                  we have a program designed to help you succeed.
                </p>
              </div>
              <div className="flex items-center gap-4 text-slate-500 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <CheckCircle2 size={16} className="text-workholo" />
                  <span>Global Recognition</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 size={16} className="text-workholo" />
                  <span>Expert Support</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <CertificationCard 
                  key={index}
                  title={cert.title}
                  description={cert.description}
                  icon={cert.icon}
                  delay={0.2 + index * 0.1} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">
                  Why Get WorkHolo Certified?
                </h2>
                <div className="space-y-8">
                  {[
                    {
                      title: "Industry Recognition",
                      desc: "Stand out in the marketplace with a verified badge of excellence.",
                      icon: Award
                    },
                    {
                      title: "Exclusive Resources",
                      desc: "Access advanced training, beta features, and internal documentation.",
                      icon: Zap
                    },
                    {
                      title: "Global Network",
                      desc: "Connect with other certified experts and potential clients worldwide.",
                      icon: Globe
                    }
                  ].map((benefit, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-workholo/10 text-workholo flex items-center justify-center">
                        <benefit.icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h4>
                        <p className="text-slate-600">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-square rounded-[40px] bg-workholo/5 border border-workholo/10 overflow-hidden flex items-center justify-center p-12">
                  <div className="relative w-full h-full bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-slate-100 rounded-full animate-pulse" />
                        <div>
                          <div className="w-32 h-4 bg-slate-100 rounded animate-pulse mb-2" />
                          <div className="w-20 h-3 bg-slate-50 rounded animate-pulse" />
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-workholo/10 text-workholo text-xs font-bold rounded-full">
                        CERTIFIED
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="w-full h-32 bg-slate-50 rounded-2xl animate-pulse" />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-20 bg-slate-50 rounded-xl animate-pulse" />
                        <div className="h-20 bg-slate-50 rounded-xl animate-pulse" />
                        <div className="h-20 bg-slate-50 rounded-xl animate-pulse" />
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-workholo rounded-full flex items-center justify-center text-white shadow-2xl shadow-workholo/40">
                      <ShieldCheck size={48} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-workholo rounded-[40px] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-workholo/30">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                  Ready to become a WorkHolo expert?
                </h2>
                <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
                  Take the first step towards certification today. Join thousands of 
                  professionals who are already transforming their careers with WorkHolo.
                </p>
                <button className="px-10 py-5 bg-white text-workholo rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-xl">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      
    </div>
  );
}
