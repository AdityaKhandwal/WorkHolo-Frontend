import { ArrowRight, Bell, CheckCircle2, Layout, Settings, Shield, Users, Wrench } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function NewsPage() {
  const newsItems = [
    {
      id: "feature-update-q1",
      title: "Major Feature Update: Enhanced Communication Control",
      subtitle: "Introducing browser notifications, granular communication preferences, and improved role-based access.",
      date: "March 2026",
      icon: Bell,
      image: "https://picsum.photos/seed/notifications/800/600",
      description: "We've rolled out a significant update to the WorkHolo platform, focusing on user experience and administrative control. This release includes real-time browser notifications to ensure you never miss a call or message, even when the tab is inactive.",
      features: [
        "Real-time Browser Notifications (TS07)",
        "Granular Communication Preferences (TS12)",
        "Improved Role Access Control (TS13)",
        "Enhanced Channel Management"
      ],
      benefits: [
        "Increased response times with instant alerts",
        "Personalized notification settings for every user",
        "Secure and precise permission management",
        "Streamlined team collaboration"
      ],
      metrics: [
        { label: "User Engagement", value: "+45%" },
        { label: "Notification Latency", value: "<100ms" },
        { label: "Security Compliance", value: "100%" }
      ]
    },
    {
      id: "maintenance-ui-v2",
      title: "System Maintenance & UI Refresh",
      subtitle: "Performance optimizations, bug fixes, and a more intuitive user interface.",
      date: "February 2026",
      icon: Wrench,
      image: "https://picsum.photos/seed/ui-refresh/800/600",
      description: "Our latest maintenance cycle (TS15) has focused on stability and visual clarity. We've squashed over 50 reported bugs and optimized our backend services to handle higher concurrent loads without compromising on speed.",
      features: [
        "UI/UX Visual Improvements",
        "Backend Performance Tuning",
        "Critical Bug Fixes (TS15)",
        "Mobile App Responsiveness"
      ],
      benefits: [
        "Smoother navigation across all modules",
        "Reduced system downtime",
        "Faster page load times",
        "Improved accessibility compliance"
      ],
      metrics: [
        { label: "Bug Resolution", value: "99.9%" },
        { label: "System Uptime", value: "99.99%" },
        { label: "UI Speed", value: "2x Faster" }
      ]
    }
  ];

  // For this page, we'll show the latest news item as the main feature
  const content = newsItems[0];
  const Icon = content.icon;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 uppercase tracking-wider">
                <Icon className="w-4 h-4" />
                Latest News & Updates
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {content.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                {content.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/demo" 
                  className="px-8 py-4 bg-primary text-white font-bold rounded-md hover:bg-primary-dark transition-colors uppercase tracking-wide text-center"
                >
                  Try New Features
                </Link>
                <Link 
                  to="/contact" 
                  className="px-8 py-4 border border-gray-300 text-gray-700 font-bold rounded-md hover:bg-gray-50 transition-colors uppercase tracking-wide text-center"
                >
                  Contact Support
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl transform translate-x-4 translate-y-4"></div>
              <img 
                src={content.image} 
                alt={content.title} 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Release Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-12">
                {content.description}
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Key Updates</h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-16">
                {content.features.map((feature: string, index: number) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-gray-800">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {content.benefits && (
                <>
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">What This Means For You</h3>
                  <div className="grid sm:grid-cols-2 gap-6 mb-16">
                    {content.benefits.map((benefit: string, index: number) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="font-medium text-gray-800">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {content.metrics && (
                <>
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">Impact Statistics</h3>
                  <div className="grid sm:grid-cols-3 gap-6">
                    {content.metrics.map((metric: { label: string, value: string }, index: number) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm text-center"
                      >
                        <div className="text-3xl font-black text-primary mb-2">{metric.value}</div>
                        <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{metric.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <div className="lg:col-span-5">
              <div className="bg-primary-bg rounded-2xl p-8 border border-primary/10 sticky top-24">
                <h3 className="text-2xl font-bold text-primary mb-4">Company Milestones</h3>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">1,000+ Organizations</h4>
                      <p className="text-sm text-gray-600">Over 1,000 organizations are now using WorkHolo to manage teams, messages, and channels.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Enterprise Ready</h4>
                      <p className="text-sm text-gray-600">Our security protocols have been upgraded to meet global enterprise standards.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Layout className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Global Reach</h4>
                      <p className="text-sm text-gray-600">WorkHolo now supports teams in over 40 countries with localized communication tools.</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-8 pt-8 border-t border-primary/10">
                  <p className="text-sm text-gray-600 mb-4">Want to stay in the loop?</p>
                  <button 
                    className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-white text-primary font-bold rounded-md hover:bg-gray-50 transition-colors border border-gray-200"
                  >
                    Subscribe to Newsletter <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
