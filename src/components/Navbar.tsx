import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";

const featuresData = {
  communication: [
    {
      title: "Team Channels",
      desc: "Organized department channels",
      path: "/features/channels",
    },
    {
      title: "Direct Messaging",
      desc: "1-on-1 private chat",
      path: "/features/messaging",
    },
    {
      title: "Real-Time Messaging",
      desc: "Instant team communication",
      path: "/features/real-time",
    },
    {
      title: "Message History",
      desc: "Searchable past conversations",
      path: "/features/history",
    },
    {
      title: "@Mentions",
      desc: "Instant team notifications",
      path: "/features/mentions",
    },
  ],
  media: [
    {
      title: "File Sharing",
      desc: "Share documents and media",
      path: "/features/file-sharing",
    },
    {
      title: "Media Preview",
      desc: "Preview images and videos",
      path: "/features/media-preview",
    },
    {
      title: "Drag & Drop",
      desc: "Easy file uploads",
      path: "/features/drag-drop",
    },
  ],
  management: [
    {
      title: "User Management",
      desc: "Create and delete users",
      path: "/features/user-management",
    },
    {
      title: "Role-Based Access",
      desc: "Granular team permissions",
      path: "/features/rbac",
    },
    {
      title: "Workspace Control",
      desc: "Manage your entire team",
      path: "/features/workspace",
    },
    {
      title: "Admin Dashboard",
      desc: "Centralized admin controls",
      path: "/features/admin",
    },
  ],
  productivity: [
    {
      title: "Structured Comm",
      desc: "Organized team collaboration",
      path: "/features/structured-comm",
    },
    {
      title: "Centralized Workspace",
      desc: "Everything in one place",
      path: "/features/centralized",
    },
    {
      title: "Mobile Responsive",
      desc: "Work from anywhere",
      path: "/features/mobile",
    },
  ],
  intelligence: [
    {
      title: "AI Summaries",
      desc: "Catch up on missed messages",
      path: "/features/ai-summaries",
      icon: "✨",
    },
    {
      title: "Smart Replies",
      desc: "AI-powered response suggestions",
      path: "/features/smart-replies",
      icon: "🤖",
    },
    {
      title: "AI Search",
      desc: "Find exactly what you need",
      path: "/features/ai-search",
    },
    {
      title: "Automated Notes",
      desc: "AI-generated meeting notes",
      path: "/features/automated-notes",
    },
  ],
  security: [
    {
      title: "Single Sign-On (SSO)",
      desc: "Secure enterprise login",
      path: "/features/sso",
    },
    {
      title: "Two-Factor Auth",
      desc: "Extra layer of security",
      path: "/features/2fa",
    },
    {
      title: "Data Encryption",
      desc: "256-bit secure encryption",
      path: "/features/encryption",
    },
    {
      title: "Audit Logs",
      desc: "Track workspace activity",
      path: "/features/audit-logs",
    },
  ],
};

const solutionsData = {
  departments: [
    { title: "Customer service", path: "/solutions/customer-service" },
    { title: "Sales", path: "/solutions/sales" },
    { title: "Human Resources", path: "/solutions/hr" },
  ],
  industries: [
    {
      title: "Manufacturing, auto and energy",
      path: "/solutions/manufacturing",
    },
    { title: "Technology", path: "/solutions/technology" },
    { title: "Small business", path: "/solutions/small-business" },
    { title: "Financial services", path: "/solutions/financial-services" },
    { title: "Retail", path: "/solutions/retail" },
    { title: "Health and life sciences", path: "/solutions/health" },
  ],
};

const resourcesData = [
  [
    { title: "Resources library", path: "/resources/library" },
    { title: "Customer stories", path: "/resources/stories" },
    { title: "Blog", path: "/resources/blog" },
  ],
  [
    { title: "What's new", path: "/resources/whats-new" },
    { title: "Workholo Marketplace", path: "/resources/marketplace" },
  ],
  [{ title: "Workholo Certified", path: "/resources/certified" }],
];

const bpoServicesData = {
  outbound: [
    { title: "Customer Retention", path: "/bpo/customer-retention" },
    { title: "Outbound Sales", path: "/bpo/outbound-sales" },
    { title: "Lead Generation", path: "/bpo/lead-generation" },
  ],
  inbound: [
    { title: "Customer Service", path: "/bpo/customer-service" },
    { title: "Technical Support", path: "/bpo/technical-support" },
    { title: "Payment Processing", path: "/bpo/payment-processing" },
  ],
  other1: [
    {
      title: "Accounting and Collections",
      path: "/bpo/accounting-collections",
    },
    { title: "Inbound Sales", path: "/bpo/inbound-sales" },
    { title: "Facility and Procurement", path: "/bpo/facility-procurement" },
  ],
  other2: [
    {
      title: "Direct Response Marketing",
      path: "/bpo/direct-response-marketing",
    },
    { title: "Back Office Processing", path: "/bpo/back-office-processing" },
    { title: "Claims Processing", path: "/bpo/claims-processing" },
  ],
  industries: [
    { title: "Healthcare & Life Sciences", path: "/bpo/industries/healthcare" },
    { title: "Banking & Financial Services", path: "/bpo/industries/finance" },
    { title: "Retail & E-commerce", path: "/bpo/industries/retail" },
    { title: "Technology & Telecom", path: "/bpo/industries/technology" },
    { title: "Travel & Hospitality", path: "/bpo/industries/travel" },
    {
      title: "Manufacturing & Logistics",
      path: "/bpo/industries/manufacturing",
    },
  ],
};

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMouseEnter = (menu: string) => {
    if (window.innerWidth >= 1024) {
      setActiveDropdown(menu);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      setActiveDropdown(null);
    }
  };

  const toggleMobileDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <div className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
      <nav className="bg-white rounded-full shadow-lg border border-gray-200 relative">
        <div className="flex justify-between items-center h-16 px-4 lg:px-8">
          {/* Logo and primary nav */}
          <div className="flex items-center gap-4 xl:gap-8 h-full">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-xl xl:text-2xl font-bold tracking-tight">
                Workholo
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-4 xl:gap-6 h-full">
              {/* Features Dropdown */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter("features")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`text-sm font-bold flex items-center gap-1 h-full transition-colors ${activeDropdown === "features" ? "text-primary" : "text-gray-800 hover:text-primary"}`}
                >
                  Features{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${activeDropdown === "features" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "features" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-[calc(100%+0.01rem)] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 flex justify-center max-h-[calc(100vh-6rem)] overflow-y-auto"
                    >
                      <div className="max-w-7xl w-full flex flex-col mx-auto">
                        <div className="flex flex-col xl:flex-row">
                          <div className="flex-1 p-8 grid grid-cols-2 xl:grid-cols-3 gap-8">
                            <div className="space-y-8">
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                  Core Communication
                                </h4>
                                <ul className="space-y-4">
                                  {featuresData.communication.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        to={item.path}
                                        className="block group"
                                      >
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                                          {item.title}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                          {item.desc}
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                  Media & Attachments
                                </h4>
                                <ul className="space-y-4">
                                  {featuresData.media.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        to={item.path}
                                        className="block group"
                                      >
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                                          {item.title}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                          {item.desc}
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="space-y-8">
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                  Team & Admin Management
                                </h4>
                                <ul className="space-y-4">
                                  {featuresData.management.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        to={item.path}
                                        className="block group"
                                      >
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                                          {item.title}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                          {item.desc}
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                  Productivity
                                </h4>
                                <ul className="space-y-4">
                                  {featuresData.productivity.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        to={item.path}
                                        className="block group"
                                      >
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                                          {item.title}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                          {item.desc}
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="space-y-8 hidden xl:block">
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                  Enterprise Security
                                </h4>
                                <ul className="space-y-4">
                                  {featuresData.security.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        to={item.path}
                                        className="block group"
                                      >
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                                          {item.title}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                          {item.desc}
                                        </div>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Right Sidebar */}
                          <div className="w-full xl:w-80 bg-gray-50 p-8 border-t xl:border-t-0 xl:border-l border-gray-100 flex flex-col">
                            <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                              Workholo Marketplace
                            </h4>
                            <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
                              <img
                                src="https://picsum.photos/seed/marketplace/300/150"
                                alt="Marketplace"
                                className="w-full h-auto rounded-md mb-4"
                                referrerPolicy="no-referrer"
                              />
                              <p className="text-sm text-gray-900 mb-2 font-medium">
                                Find new agents and apps that fit your team's
                                needs.
                              </p>
                              <Link
                                to="/marketplace"
                                className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
                              >
                                Browse marketplace{" "}
                                <ArrowRight className="w-4 h-4" />
                              </Link>
                            </div>
                            <div className="mt-auto space-y-3">
                              <Link
                                to="/what-is-workholo"
                                className="block text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                              >
                                What is Workholo?
                              </Link>
                              <Link
                                to="/vs-email"
                                className="block text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                              >
                                Workholo vs email
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="w-full bg-white border-t border-gray-100 py-4 px-8 flex items-center gap-6">
                          <Link
                            to="/demo"
                            className="text-sm font-bold text-primary hover:underline"
                          >
                            Watch demo
                          </Link>
                          <Link
                            to="/download"
                            className="text-sm font-bold text-primary hover:underline"
                          >
                            Download Workholo
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Solutions Dropdown */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter("solutions")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`text-sm font-bold flex items-center gap-1 h-full transition-colors ${activeDropdown === "solutions" ? "text-primary" : "text-gray-800 hover:text-primary"}`}
                >
                  Solutions{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${activeDropdown === "solutions" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "solutions" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-[calc(100%+0.1rem)] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 flex justify-center max-h-[calc(100vh-6rem)] overflow-y-auto"
                    >
                      <div className="max-w-7xl w-full flex flex-col mx-auto">
                        <div className="flex flex-col xl:flex-row">
                          <div className="flex-1 p-8 grid grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                By Department
                              </h4>
                              <ul className="space-y-4">
                                {solutionsData.departments.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                                By Industry
                              </h4>
                              <ul className="space-y-4">
                                {solutionsData.industries.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full xl:w-80 bg-gray-50 p-8 border-t xl:border-t-0 xl:border-l border-gray-100 flex flex-col">
                            <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                              Template Gallery
                            </h4>
                            <div className="mb-6">
                              <img
                                src="https://picsum.photos/seed/templates/300/150"
                                alt="Templates"
                                className="w-full h-auto rounded-md mb-4"
                                referrerPolicy="no-referrer"
                              />
                              <p className="text-sm text-gray-900 mb-2 font-medium">
                                Start work faster with pre-made templates for
                                every task.
                              </p>
                              <Link
                                to="/templates"
                                className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
                              >
                                See all templates{" "}
                                <ArrowRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* BPO Services Dropdown */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter("bpo")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`text-sm font-bold flex items-center gap-1 h-full transition-colors ${activeDropdown === "bpo" ? "text-primary" : "text-gray-800 hover:text-primary"}`}
                >
                  BPO Services{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${activeDropdown === "bpo" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "bpo" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-[calc(100%+0.1rem)] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 flex justify-center max-h-[calc(100vh-6rem)] overflow-y-auto"
                    >
                      <div className="max-w-7xl w-full flex flex-col mx-auto">
                        <div className="flex flex-col xl:flex-row">
                          <div className="flex-1 p-8 grid grid-cols-2 xl:grid-cols-4 gap-8">
                            <div>
                              <h4 className="text-sm font-bold text-primary mb-6">
                                Outbound Services
                              </h4>
                              <ul className="space-y-4">
                                {bpoServicesData.outbound.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-primary mb-6">
                                Inbound Services
                              </h4>
                              <ul className="space-y-4">
                                {bpoServicesData.inbound.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="hidden xl:block">
                              <h4 className="text-sm font-bold text-transparent mb-6 select-none">
                                Other Services
                              </h4>
                              <ul className="space-y-4">
                                {bpoServicesData.other1.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="hidden xl:block">
                              <h4 className="text-sm font-bold text-transparent mb-6 select-none">
                                Other Services
                              </h4>
                              <ul className="space-y-4">
                                {bpoServicesData.other2.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="w-full xl:w-80 bg-gray-50 p-8 border-t xl:border-t-0 xl:border-l border-gray-100 flex flex-col">
                            <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                              Industries
                            </h4>
                            <ul className="space-y-4">
                              {bpoServicesData.industries.map((item) => (
                                <li key={item.title}>
                                  <Link
                                    to={item.path}
                                    className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                  >
                                    {item.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/enterprise"
                className="text-sm font-bold text-gray-800 hover:text-primary h-full flex items-center transition-colors"
              >
                Enterprise
              </Link>

              {/* Resources Dropdown */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`text-sm font-bold flex items-center gap-1 h-full transition-colors ${activeDropdown === "resources" ? "text-primary" : "text-gray-800 hover:text-primary"}`}
                >
                  Resources{" "}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${activeDropdown === "resources" ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {activeDropdown === "resources" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-[calc(100%+0.1rem)] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 flex justify-center max-h-[calc(100vh-6rem)] overflow-y-auto"
                    >
                      <div className="max-w-7xl w-full flex flex-col mx-auto">
                        <div className="flex flex-col xl:flex-row">
                          <div className="flex-1 p-8 grid grid-cols-2 xl:grid-cols-3 gap-8">
                            {resourcesData.map((col, idx) => (
                              <ul key={idx} className="space-y-4">
                                {col.map((item) => (
                                  <li key={item.title}>
                                    <Link
                                      to={item.path}
                                      className="block font-medium text-gray-700 hover:text-primary transition-colors"
                                    >
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                          <div className="w-full xl:w-80 bg-gray-50 p-8 border-t xl:border-t-0 xl:border-l border-gray-100 flex flex-col">
                            <h4 className="text-xs font-bold text-gray-900 mb-4 uppercase tracking-wider">
                              Featured
                            </h4>
                            <div className="mb-6">
                              <img
                                src="https://picsum.photos/seed/featured/300/150"
                                alt="Featured"
                                className="w-full h-auto rounded-md mb-4"
                                referrerPolicy="no-referrer"
                              />
                              <p className="text-sm text-gray-900 mb-2 font-medium">
                                Winning in the AI era of work.
                              </p>
                              <Link
                                to="/resources/featured"
                                className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
                              >
                                Learn more <ArrowRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/pricing"
                className="text-sm font-bold text-gray-800 hover:text-primary h-full flex items-center transition-colors"
              >
                Pricing
              </Link>
            </div>
          </div>

          {/* Secondary nav (Desktop) */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5">
            <div className="flex items-center gap-2 xl:gap-3 ml-2">
              <Link
                to="/demo"
                className="text-[10px] xl:text-xs font-bold text-primary border border-primary px-3 xl:px-5 py-2 xl:py-2.5 rounded hover:bg-primary-bg transition-colors uppercase tracking-wider whitespace-nowrap"
              >
                REQUEST A DEMO
              </Link>
              <Link
                to="/signup"
                className="text-[10px] xl:text-xs font-bold text-white bg-primary px-3 xl:px-5 py-2 xl:py-2.5 rounded hover:bg-primary-dark transition-colors uppercase tracking-wider whitespace-nowrap"
              >
                GET STARTED
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="lg:hidden absolute top-[calc(100%+0.5rem)] left-0 w-full bg-white shadow-2xl rounded-2xl border border-gray-100 z-50 max-h-[calc(100vh-6rem)] overflow-y-auto"
            >
              <div className="px-4 py-6 space-y-4">
                {/* Features Mobile */}
                <div className="border-b border-gray-100 pb-4">
                  <button
                    onClick={() => toggleMobileDropdown("features-mobile")}
                    className="flex items-center justify-between w-full py-2 text-lg font-bold text-gray-900"
                  >
                    Features{" "}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${activeDropdown === "features-mobile" ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "features-mobile" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pl-4 space-y-6">
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Core Communication
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.communication.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Smart & AI Features
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.intelligence.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Media & Attachments
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.media.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Team & Admin Management
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.management.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Productivity
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.productivity.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Enterprise Security
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {featuresData.security.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block group"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <div className="font-bold text-gray-900 group-hover:text-primary">
                                    {item.title}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {item.desc}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Solutions Mobile */}
                <div className="border-b border-gray-100 pb-4">
                  <button
                    onClick={() => toggleMobileDropdown("solutions-mobile")}
                    className="flex items-center justify-between w-full py-2 text-lg font-bold text-gray-900"
                  >
                    Solutions{" "}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${activeDropdown === "solutions-mobile" ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "solutions-mobile" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pl-4 space-y-6">
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              By Department
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              {solutionsData.departments.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block text-gray-700 font-medium hover:text-primary"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              By Industry
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {solutionsData.industries.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block text-gray-700 font-medium hover:text-primary"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* BPO Services Mobile */}
                <div className="border-b border-gray-100 pb-4">
                  <button
                    onClick={() => toggleMobileDropdown("bpo-mobile")}
                    className="flex items-center justify-between w-full py-2 text-lg font-bold text-gray-900"
                  >
                    BPO Services{" "}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${activeDropdown === "bpo-mobile" ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "bpo-mobile" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pl-4 space-y-6">
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Outbound & Inbound
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[
                                ...bpoServicesData.outbound,
                                ...bpoServicesData.inbound,
                                ...bpoServicesData.other1,
                                ...bpoServicesData.other2,
                              ].map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block text-gray-700 font-medium hover:text-primary"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-4">
                              Industries
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {bpoServicesData.industries.map((item) => (
                                <Link
                                  key={item.title}
                                  to={item.path}
                                  className="block text-gray-700 font-medium hover:text-primary"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/enterprise"
                  className="block py-2 text-lg font-bold text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Enterprise
                </Link>

                {/* Resources Mobile */}
                <div className="border-b border-gray-100 pb-4">
                  <button
                    onClick={() => toggleMobileDropdown("resources-mobile")}
                    className="flex items-center justify-between w-full py-2 text-lg font-bold text-gray-900"
                  >
                    Resources{" "}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${activeDropdown === "resources-mobile" ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "resources-mobile" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pl-4 space-y-6">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {resourcesData.flat().map((item) => (
                              <Link
                                key={item.title}
                                to={item.path}
                                className="block text-gray-700 font-medium hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {item.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/pricing"
                  className="block py-2 text-lg font-bold text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </Link>

                <div className="pt-6 flex flex-col gap-3">
                  <Link
                    to="/signup"
                    className="text-center font-bold py-4 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/demo"
                    className="text-center font-bold py-4 border border-gray-200 text-gray-900 rounded-xl active:scale-95 transition-transform"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Request a Demo
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
