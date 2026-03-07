import { Facebook, Globe, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Watch demo", path: "/product/demo" },
        { label: "Pricing", path: "/product/pricing" },
        { label: "Paid vs Free", path: "/product/compare" },
        { label: "Change log", path: "/product/changelog" },
        { label: "Status", path: "/product/status" },
      ]
    },
    {
      title: "Features",
      links: [
        { label: "Channels", path: "/features/channels" },
        { label: "Workholo Connect", path: "/features/connect" },
        { label: "Messaging", path: "/features/messaging" },
        { label: "Canvas", path: "/features/canvas" },
        { label: "Lists", path: "/features/lists" },
      ]
    },
    {
      title: "Solutions",
      links: [
        { label: "Customer service", path: "/solutions/customer-service" },
        { label: "Sales", path: "/solutions/sales" },
        { label: "Project management", path: "/solutions/pm" },
        { label: "Marketing", path: "/solutions/marketing" },
        { label: "Security", path: "/solutions/security" },
      ]
    },
    {
      title: "Resources",
      links: [
        { label: "Help Centre", path: "/bpo/customer-service" },
        { label: "What's new", path: "/resources/whats-new" },
        { label: "Resources library", path: "/resources/library" },
        { label: "Workholo blog", path: "/resources/blog" },
        { label: "Customer stories", path: "/resources/stories" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About us", path: "/company/about" },
        { label: "News", path: "/company/news" },
        { label: "Brand centre", path: "/company/brand" },
        { label: "Careers", path: "/company/careers" },
        { label: "Workholo shop", path: "/company/shop" },
      ]
    }
  ];

  return (
    <footer className="bg-white pt-12 md:pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 md:mb-16">
          <div className="mb-10 md:mb-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-5 h-5 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">Workholo</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-10 gap-x-8 w-full md:w-auto md:flex-1 md:ml-20">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-bold text-xs uppercase tracking-widest text-gray-900 mb-6">{section.title}</h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link 
                        to={link.path} 
                        className="text-gray-600 hover:text-primary transition-colors text-sm block py-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
            <button className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors cursor-pointer group">
              <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Change region
            </button>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-3 text-sm text-gray-500">
              <Link to="/status" className="hover:text-primary transition-colors">Status</Link>
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
              <Link to="/privacy-choices" className="hover:text-primary transition-colors">Your privacy choices</Link>
              <Link to="/cookies" className="hover:text-primary transition-colors">Cookie preferences</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact us</Link>
            </div>
          </div>
          
          <div className="flex items-center gap-5 text-gray-600">
            <Link to="https://linkedin.com" target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform"><Linkedin className="w-5 h-5" /></Link>
            <Link to="https://instagram.com" target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform"><Instagram className="w-5 h-5" /></Link>
            <Link to="https://facebook.com" target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform"><Facebook className="w-5 h-5" /></Link>
            <Link to="https://twitter.com" target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform"><Twitter className="w-5 h-5" /></Link>
            <Link to="https://youtube.com" target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform"><Youtube className="w-5 h-5" /></Link>
          </div>
        </div>
        
        <div className="mt-10 text-[11px] leading-relaxed text-gray-500 text-center md:text-left max-w-3xl">
          ©2026 Workholo Technologies, LLC, a Salesforce company. All rights reserved. Various trademarks held by their respective owners. Slack and Workholo are registered trademarks of Salesforce, Inc.
        </div>
      </div>
    </footer>
  );
}
