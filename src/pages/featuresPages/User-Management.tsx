import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Search,
  ChevronDown,
  Check,
  Plus,
  ArrowRight,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Download,
} from "lucide-react";

// --- Components ---

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white";
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles =
    "px-4 py-3 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200 text-center inline-block";
  const variants = {
    primary: "bg-slack-purple text-white hover:bg-slack-purple-hover",
    outline:
      "border-2 border-slack-purple text-slack-purple hover:border-slack-purple-hover hover:bg-gray-50",
    white: "bg-white text-slack-purple hover:bg-gray-100",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const NavItem = ({
  label,
  hasDropdown = false,
}: {
  label: string;
  hasDropdown?: boolean;
}) => (
  <div className="flex items-center gap-1 cursor-pointer hover:text-slack-purple transition-colors font-bold text-[15px]">
    {label}
    {hasDropdown && <ChevronDown size={14} />}
  </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="text-[13px] font-bold tracking-[0.1em] uppercase mb-4">
    {children}
  </div>
);

const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-6">
      <button
        className="flex justify-between items-center w-full text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-xl font-bold group-hover:text-slack-blue transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function UserManagemenet() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen p-20 bg-white selection:bg-slack-purple selection:text-white">
      {/* Navigation */}

      {/* Hero Section */}
      <section className="pt-10 pb-10 lg:pt-3 lg:pb-32 overflow-hidden">
        <div className="slack-container grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-[48px] lg:text-[64px] font-black leading-[1.1] mb-6 tracking-tight">
              User management, directly from one dashboard
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-gray-700 leading-relaxed max-w-lg">
              User management allows administrators to control user accounts,
              permissions, and access levels from one centralized dashboard.
            </p>

            <div className="space-y-4 mb-10">
              <p className="font-bold text-sm">
                Learn how administrators manage users by:
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <Check size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4">
                    ADDING USERS
                  </span>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <Check size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4">
                    MANAGING PERMISSIONS
                  </span>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm cursor-pointer group">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-slack-purple group-hover:text-white transition-colors">
                    <Check size={12} />
                  </div>
                  <span className="underline decoration-2 underline-offset-4">
                    ORGANISING ROLES
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="px-10">
                GET STARTED
              </Button>
              <Button variant="outline" className="px-10">
                TALK TO SALES
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-slack-purple/5 rounded-3xl p-4 lg:p-8">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Mock Slack UI */}
                <div className="bg-[#350d36] h-8 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ecb22e]" />
                  <div className="w-3 h-3 rounded-full bg-[#2eb67d]" />
                  <div className="w-3 h-3 rounded-full bg-[#e01e5a]" />
                </div>
                <div className="flex h-[400px]">
                  <div className="w-1/4 bg-[#3f0e40] p-4 hidden sm:block">
                    <div className="h-4 w-full bg-white/10 rounded mb-4" />
                    <div className="h-4 w-3/4 bg-white/10 rounded mb-2" />
                    <div className="h-4 w-1/2 bg-white/10 rounded mb-2" />
                    <div className="h-4 w-2/3 bg-white/10 rounded mb-2" />
                    <div className="mt-8">
                      <div className="text-[10px] text-white/50 font-bold mb-2">
                        Channels
                      </div>
                      <div className="h-4 w-full bg-white/20 rounded mb-2" />
                      <div className="h-4 w-full bg-white/10 rounded mb-2" />
                    </div>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <div className="font-bold text-lg"># project-launch</div>
                      <div className="flex gap-2">
                        <div className="w-8 h-8 rounded bg-gray-100" />
                        <div className="w-8 h-8 rounded bg-gray-100" />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded bg-orange-100 flex-shrink-0" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold">Madhu Sharma</span>
                            <span className="text-xs text-gray-400">
                              10:42 AM
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">
                            Add a new user to the system here 👇{" "}
                            <span className="text-slack-blue cursor-pointer">
                              here!
                            </span>{" "}
                            👇
                          </p>
                          <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3">
                            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center text-white">
                              <Plus size={16} />
                            </div>
                            <div>
                              <div className="text-xs font-bold">
                                Create new user
                              </div>
                              <div className="text-[10px] text-gray-500">
                                List
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded bg-blue-100 flex-shrink-0" />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold">Fathima Parveen</span>
                            <span className="text-xs text-gray-400">
                              10:45 AM
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">
                            User successfully added!
                          </p>
                          <div className="mt-2 flex gap-1">
                            <div className="px-2 py-1 bg-gray-100 rounded-full text-xs flex items-center gap-1">
                              👍 <span className="font-bold">3</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collaborating Section */}
      <section className="py-20 lg:py-32">
        <div className="slack-container grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-[400px] flex">
                <div className="w-1/3 bg-[#3f0e40] p-4 hidden sm:block">
                  <div className="h-4 w-full bg-white/10 rounded mb-8" />
                  <div className="text-[10px] text-white/50 font-bold mb-4 uppercase">
                    Channels
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 w-full bg-white/10 rounded" />
                    <div className="h-4 w-full bg-white/10 rounded" />
                    <div className="h-4 w-full bg-white/30 rounded" />
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <div className="font-bold text-lg mb-6 border-b pb-4">
                    # product-launch
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded bg-blue-200" />
                      <div>
                        <div className="font-bold text-sm mb-1">Kriti</div>
                        <p className="text-sm text-gray-600">
                          Sandeep is helping with the launch.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded bg-purple-200" />
                      <div>
                        <div className="font-bold text-sm mb-1">Madhu</div>
                        <p className="text-sm text-gray-600">
                          Hooray! Welcome to the team{" "}
                          <span className="text-slack-blue">Sandeep</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded bg-orange-200" />
                      <div>
                        <div className="font-bold text-sm mb-1">Sandeep</div>
                        <p className="text-sm text-gray-600 italic">
                          Sandeep joined #product-launch
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionLabel>COLLABORATING</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              Add and manage users quickly
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Easily add new users to your system and assign them the correct
              access level so your team can start working immediately.
              <span className="text-slack-blue underline cursor-pointer">
                huddle
              </span>{" "}
              to chat live with your team, or record a{" "}
              <span className="text-slack-blue underline cursor-pointer">
                clip
              </span>{" "}
              to quickly share updates and feedback.
            </p>
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="slack-container grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionLabel>MANAGING PERMISSIONS</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              Control user permissions securely
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Assign roles and permissions to users to control what actions they
              can perform within the system.
              <span className="text-slack-blue underline cursor-pointer">
                list
              </span>
              . Here, teams can manage tasks, prioritise work, monitor progress
              and drive accountability.
            </p>
          </div>
          <div>
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-[400px] flex">
                <div className="w-12 bg-[#3f0e40] flex flex-col items-center py-6 gap-6">
                  <div className="w-8 h-8 rounded bg-white/20" />
                  <div className="w-8 h-8 rounded bg-white/40" />
                  <div className="w-8 h-8 rounded bg-white/20" />
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="font-bold text-lg">
                      # marketing-campaign
                    </div>
                    <div className="w-6 h-6 rounded bg-gray-100" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100" />
                      <div className="font-bold text-sm">Kriti</div>
                    </div>
                    <div className="text-sm font-bold mb-2">Milestones:</div>
                    <div className="space-y-3 pl-4">
                      <div className="flex justify-between text-xs">
                        <span>14/10: Hold kick-off meeting</span>
                        <span className="font-bold">Done</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>20/10: Secure budget</span>
                        <span className="font-bold text-slack-blue">
                          In progress
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span>27/10: Finalise creative</span>
                        <span className="font-bold text-slack-blue">
                          In progress
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-6">
                      <div className="w-10 h-6 bg-red-100 rounded" />
                      <div className="w-10 h-6 bg-green-100 rounded" />
                      <div className="w-10 h-6 bg-yellow-100 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organising Section */}
      <section className="py-20 lg:py-32">
        <div className="slack-container grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 h-[400px] flex">
                <div className="w-1/4 bg-[#3f0e40] p-4 hidden sm:block">
                  <div className="h-4 w-full bg-white/10 rounded mb-4" />
                  <div className="h-4 w-3/4 bg-white/10 rounded mb-8" />
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-white/10 rounded" />
                    <div className="h-3 w-full bg-white/10 rounded" />
                    <div className="h-3 w-full bg-white/10 rounded" />
                  </div>
                </div>
                <div className="flex-1 flex">
                  <div className="w-1/2 p-6 border-r">
                    <div className="font-bold text-sm mb-6">
                      # project-galaxy
                    </div>
                    <div className="space-y-4">
                      <div className="h-3 w-full bg-gray-100 rounded" />
                      <div className="h-3 w-3/4 bg-gray-100 rounded" />
                      <div className="h-3 w-1/2 bg-gray-100 rounded" />
                      <div className="h-3 w-full bg-gray-100 rounded" />
                    </div>
                  </div>
                  <div className="w-1/2 p-6 bg-gray-50">
                    <div className="font-bold text-sm mb-4">Canvas</div>
                    <div className="text-xs font-bold mb-2">
                      👋 Welcome to Project Galax
                    </div>
                    <p className="text-[10px] text-gray-500 mb-4">
                      This canvas will be your single source of truth for all
                      information about
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-bold">
                      <div className="w-4 h-4 bg-yellow-400 rounded" />
                      Project m
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionLabel>ORGANISING</SectionLabel>
            <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
              Role based user management for better control
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Create a{" "}
              <span className="text-slack-blue underline cursor-pointer">
                canvas
              </span>{" "}
              to collect and manage project information, including everything
              from key stakeholders and resources to project timelines and
              deliverables.
            </p>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="slack-container text-center mb-16">
          <h2 className="text-[32px] lg:text-[44px] font-black leading-tight mb-6">
            Simplify user administration
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Use predefined user management templates to quickly configure roles,
            permissions, and access policies.
          </p>
        </div>

        <div className="slack-container grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-[#fcf3e1] rounded-3xl p-12">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-4 border-b flex items-center justify-between">
                <div className="font-bold text-sm"># feedback-</div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-gray-100" />
                  <div className="w-6 h-6 rounded bg-gray-100" />
                </div>
              </div>
              <div className="p-6">
                <div className="font-bold text-xl mb-2">Feedback tracker</div>
                <p className="text-xs text-gray-400 mb-6">
                  Describe how your team plans to use this list
                </p>
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-[10px] font-bold text-gray-400 border-b pb-2">
                    <span>Feedback</span>
                    <span>Details</span>
                    <span>Type</span>
                    <span>Severity</span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-[10px] items-center border-b pb-2">
                    <span className="font-bold">Button is confusing</span>
                    <span className="text-gray-500">
                      The button says 'Confirm and ...
                    </span>
                    <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-center">
                      💔 Pain point
                    </span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-600 rounded-full text-center">
                      Medium
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-[10px] items-center border-b pb-2">
                    <span className="font-bold">Colours are too similar</span>
                    <span className="text-gray-500">
                      The orange and yellow status ...
                    </span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-600 rounded-full text-center">
                      📝 Design n...
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-center">
                      Low
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-[10px] items-center">
                    <span className="font-bold">Love the new update!</span>
                    <span className="text-gray-500">
                      It's made it so much easier for m...
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-600 rounded-full text-center">
                      ❤️ Praise
                    </span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-center">
                      Low
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              "User management starter kit",
              "User feedback tracker",
              "Role permission manager",
              "Admin dashboard checklist",
            ].map((template, idx) => (
              <div
                key={template}
                className={`p-8 rounded-xl cursor-pointer transition-all duration-300 ${idx === 1 ? "bg-gray-50 border-l-4 border-slack-purple shadow-sm" : "hover:bg-gray-50"}`}
              >
                <h3 className="text-lg font-bold mb-2">{template}</h3>
                {idx === 1 ? (
                  <>
                    <p className="text-gray-600 mb-4">
                      Organize and prioritize user feedback and requests efficiently
                    </p>
                    <div className="flex items-center gap-2 text-slack-blue font-bold group">
                      See template{" "}
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-gray-500 text-sm">
                    Essentials for keeping projects on track.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 flex justify-center lg:py-32 bg-white">
        <div className="slack-container max-w-4xl">
          <h2 className="text-[32px] lg:text-[44px] font-black text-center mb-16">
            Frequently asked questions
          </h2>
          <div className="space-y-0">
            <FAQItem
              question="What is project management?"
              answer="Project management is the process of leading the work of a team to achieve all project goals within the given constraints. In Slack, this means bringing together the right people, information and tools to move work forwards efficiently."
            />
            <FAQItem
              question="Is Slack a PM tool?"
              answer="Slack is a collaboration hub that integrates with your favourite project management tools (like Asana, Jira or Trello) and also provides built-in features like lists, canvases and huddles to manage projects directly within the platform."
            />
            <FAQItem
              question="What types of projects can I manage with Slack?"
              answer="You can manage any type of project in Slack, from marketing campaigns and product launches to software development sprints and HR onboarding processes. Slack's flexibility makes it suitable for teams of all sizes and industries."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
     

      {/* Footer */}
    </div>
  );
}
