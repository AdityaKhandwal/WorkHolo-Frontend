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
  Minus,
  Shield,
  Key,
  Activity,
  UserCheck,
  Bell
} from 'lucide-react';


const Hero = () => {
  return (
    <section className="bg-brand-beige pt-16 pb-24 overflow-hidden">
      <div className="slack-container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
            Enterprise-Grade Security for Every Call
          </h1>
          <p className="text-lg mb-8 max-w-lg">
            Protect your communications with robust password management, detailed session logs, and granular access controls. Stay alert with real-time security notifications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary">SECURE YOUR TEAM</button>
            <button className="btn-secondary bg-transparent">VIEW SECURITY DOCS</button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] lg:h-[500px]"
        >
          {/* Collage of security elements */}
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl z-10 bg-brand flex items-center justify-center">
             <Lock size={64} className="text-white" />
          </div>
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl z-10 bg-brand-light flex items-center justify-center">
             <Shield size={80} className="text-brand" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full overflow-hidden border-8 border-brand shadow-2xl z-20">
            <img src="https://picsum.photos/seed/security/400/400" alt="Security" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
          </div>
          
          {/* Security Alerts */}
          <div className="absolute top-4 right-0 bg-white p-4 rounded-2xl shadow-lg z-30 max-w-[200px]">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-brand rounded-sm flex items-center justify-center text-[10px] text-white font-bold">!</div>
              <span className="text-[10px] text-gray-500">Security Alert</span>
            </div>
            <p className="text-sm font-bold">New login from unrecognized device.</p>
          </div>

          <div className="absolute bottom-20 left-0 bg-brand p-3 rounded-full shadow-lg z-30 px-6">
            <p className="text-sm font-bold text-white">2FA Enabled Successfully</p>
          </div>

          <div className="absolute bottom-1/4 right-0 bg-brand-light p-3 rounded-full shadow-lg z-30 px-6 border border-brand">
            <p className="text-sm font-bold text-brand">Session Log Updated</p>
          </div>

          <div className="absolute top-1/3 left-0 bg-white p-2 rounded-full shadow-lg z-30 flex items-center gap-2 px-4">
            <span className="text-lg">🛡️</span>
            <span className="text-sm font-bold">Safe</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionSessionLogs = () => {
  return (
    <section className="bg-brand-beige py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="bg-[#1a1d21] p-4 flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="text-gray-400 text-xs">Security Dashboard - Session Logs</div>
          </div>
          <div className="flex h-[400px]">
            <div className="w-1/3 bg-[#1a1d21] border-r border-gray-700 p-4">
              <div className="text-white font-bold mb-4 flex items-center justify-between">
                Admin Console <ChevronDown size={14} />
              </div>
              <div className="space-y-2">
                <div className="text-gray-400 text-xs uppercase font-bold">Security</div>
                {['session-logs', 'access-control', 'audit-trail', 'ip-whitelist', 'mfa-status', 'api-keys', 'threat-detection', 'compliance'].map((ch, i) => (
                  <div key={ch} className={`text-sm py-1 px-2 rounded cursor-pointer ${i === 0 ? 'bg-brand text-white' : 'text-gray-400 hover:bg-gray-800'}`}>
                    {ch.replace('-', ' ')}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded bg-brand flex items-center justify-center text-white">
                  <Activity size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm">System Audit</span>
                    <span className="text-xs text-gray-500">12:35</span>
                  </div>
                  <p className="text-sm">Login successful for <span className="text-brand">admin@company.com</span> from IP 192.168.1.45 (London, UK).</p>
                  <div className="mt-2 border border-gray-200 rounded-lg p-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-light rounded flex items-center justify-center text-brand">
                      <Globe size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Browser: Chrome 122.0.0</div>
                      <div className="text-[10px] text-gray-500">OS: macOS Sonoma</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                 <div className="w-10 h-10 rounded bg-red-500 flex items-center justify-center text-white">
                  <Lock size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm">Security Guard</span>
                    <span className="text-xs text-gray-500">12:38</span>
                  </div>
                  <p className="text-sm">Failed login attempt detected for <span className="text-brand">user_492</span>. Account locked for 30 minutes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Monitor every action with detailed session logs
          </h2>
          <p className="text-lg text-gray-700">
            Gain full visibility into your workspace security. Track logins, IP addresses, and system changes in real-time to identify and respond to suspicious activity instantly.
          </p>
        </div>
      </div>
    </section>
  );
};

const SectionPasswordManagement = () => {
  return (
    <section className="bg-white py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Robust password management and MFA
          </h2>
          <p className="text-lg text-gray-700">
            Enforce strong password policies and multi-factor authentication across your entire organization. Ensure that only authorized personnel can access sensitive dialer data.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
            <span className="font-black">Security Settings</span>
          </div>
          <div className="p-6 space-y-8">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded bg-brand-light flex items-center justify-center text-brand">
                <Key size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm">Password Policy</span>
                </div>
                <div className="mt-1">
                  <div className="font-bold text-sm">Requirements</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Minimum 12 characters</li>
                    <li>Special characters required</li>
                    <li>Rotate every 90 days</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded bg-brand-light flex items-center justify-center text-brand">
                <UserCheck size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm">Multi-Factor Auth</span>
                </div>
                <div className="mt-1">
                  <div className="font-bold text-sm">Status: Required</div>
                  <ul className="list-disc list-inside text-sm text-gray-700 ml-2">
                    <li>Authenticator App (Primary)</li>
                    <li>SMS Backup (Secondary)</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="border border-brand rounded p-4 text-sm text-brand bg-brand-light font-bold text-center">
              Update Security Preferences
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SectionRoleBasedAccess = () => {
  return (
    <section className="bg-white py-24">
      <div className="slack-container grid lg:grid-cols-2 gap-16 items-center">
        <div className="grid gap-4">
          {[
            { name: 'Administrator', category: 'Full System Access', icon: <Shield className="text-brand" /> },
            { name: 'Manager', category: 'Team & Report Access', icon: <Layers className="text-brand" /> },
            { name: 'Agent', category: 'Dialer & Lead Access', icon: <UserCheck className="text-brand" /> },
            { name: 'Auditor', category: 'Read-Only Logs Access', icon: <Search className="text-brand" /> },
          ].map((role) => (
            <div key={role.name} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 flex items-center justify-center bg-brand-light rounded">
                {role.icon}
              </div>
              <div>
                <div className="font-black text-sm">{role.name}</div>
                <div className="text-xs text-gray-500">{role.category}</div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
            Granular role-based access control
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Define exactly what each team member can see and do. From full administrative control to read-only auditor roles, our RBAC system ensures the principle of least privilege is always maintained.
          </p>
          <a href="#" className="text-brand font-bold flex items-center gap-2 hover:underline">
            Manage permissions <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

const SectionNotifications = () => {
  return (
    <section className="bg-white py-24 border-t border-gray-100">
      <div className="slack-container text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
          Real-time security alerts and notifications
        </h2>
        <p className="text-lg text-gray-700 max-w-4xl mx-auto">
          Stay informed with instant browser notifications for critical security events. Whether it's a new login, a permission change, or a potential threat, you'll know the moment it happens.
        </p>
      </div>
      <div className="slack-container grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center text-brand">
            <Bell size={24} />
          </div>
          <h3 className="text-xl font-black">Browser Notifications</h3>
          <p className="text-gray-600">
            Receive push alerts directly in your browser for immediate awareness of security incidents, even when the app is in the background.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center text-brand">
            <Activity size={24} />
          </div>
          <h3 className="text-xl font-black">Audit Trail Alerts</h3>
          <p className="text-gray-600">
            Automatically trigger notifications for specific audit events, such as bulk data exports or system configuration changes.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center text-brand">
            <Lock size={24} />
          </div>
          <h3 className="text-xl font-black">Threat Detection</h3>
          <p className="text-gray-600">
            Our intelligent system monitors for brute-force attacks and suspicious patterns, alerting your security team instantly.
        </p>
        </div>
      </div>
    </section>
  );
};

const SectionBlog = () => {
  const cards = [
    {
      label: 'Security Guide',
      title: 'Best practices for securing your dialer workspace',
      image: 'https://picsum.photos/seed/sec1/600/400',
      link: 'READ GUIDE'
    },
    {
      label: 'Compliance',
      title: 'Understanding SOC2 and GDPR in communication',
      image: 'https://picsum.photos/seed/sec2/600/400',
      link: 'LEARN MORE'
    },
    {
      label: 'Tutorial',
      title: 'How to set up advanced role-based access',
      image: 'https://picsum.photos/seed/sec3/600/400',
      link: 'WATCH TUTORIAL'
    }
  ];

  return (
    <section className="bg-[#f5f5f5] py-24">
      <div className="slack-container text-center mb-12">
        <h2 className="text-4xl font-black">Security insights and resources</h2>
      </div>
      <div className="slack-container grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-4 flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer group">
            <img src={card.image} alt={card.title} className="w-full aspect-[3/2] object-cover mb-4" referrerPolicy="no-referrer" />
            <div className="text-xs text-gray-500 mb-2">{card.label}</div>
            <h3 className="text-xl font-black mb-auto leading-tight">{card.title}</h3>
            <div className="mt-8 flex items-center justify-between text-brand font-bold text-xs tracking-widest">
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
      q: "How are session logs stored and for how long?",
      a: "Session logs are encrypted and stored in our secure database. Retention periods can be customized from 30 days to 7 years depending on your compliance requirements."
    },
    {
      q: "Can I integrate my own SSO provider?",
      a: "Yes, we support integration with major SSO providers including Okta, Azure AD, and Google Workspace via SAML 2.0."
    },
    {
      q: "What happens if a security threat is detected?",
      a: "Our system automatically triggers browser notifications, sends email alerts to administrators, and can optionally lock the affected account or IP address."
    }
  ];

  return (
    <section className="flex justify-center bg-white py-24">
      <div className="slack-container max-w-3xl">
        <h2 className="text-5xl font-black text-center mb-16">Security FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-200">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-brand transition-colors"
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
    <section className="relative bg-brand py-32 overflow-hidden">
      {/* Curved top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113,2,1200,46.29V0Z"></path>
        </svg>
      </div>
      
      <div className="slack-container text-center relative z-10">
        <h2 className="text-4xl lg:text-6xl font-black text-white mb-12">Secure your communications today</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-white">GET STARTED</button>
          <button className="btn-outline-white">TALK TO SECURITY TEAM</button>
        </div>
      </div>
    </section>
  );
};


export default function SecuritySolution() {
  return (
    <div className="flex flex-col px-20 justify-center min-h-screen bg-white selection:bg-brand/30">
      <Hero />
      <SectionSessionLogs />
      <SectionPasswordManagement />
      <SectionRoleBasedAccess />
      <SectionNotifications />
      <SectionBlog />
      <FAQ />
      <BottomHero />
    </div>
  );
}
