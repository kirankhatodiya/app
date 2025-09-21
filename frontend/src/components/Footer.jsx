import React from 'react';
import { Mail, Phone, Linkedin, Github, Heart } from 'lucide-react';
import portfolioData from '../data/mock';

const Footer = () => {
  const { about } = portfolioData;
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Mail,
      href: `mailto:${about.contact.email}`,
      label: 'Email',
      color: 'hover:text-emerald-600'
    },
    {
      icon: Phone,
      href: `tel:${about.contact.phone}`,
      label: 'Phone',
      color: 'hover:text-amber-600'
    },
    {
      icon: Linkedin,
      href: about.contact.linkedin,
      label: 'LinkedIn',
      color: 'hover:text-blue-600',
      external: true
    },
    {
      icon: Github,
      href: 'https://github.com/kirankhatodiya',
      label: 'GitHub',
      color: 'hover:text-slate-900',
      external: true
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900/20"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand & Copyright */}
          <div className="text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent hover:from-amber-400 hover:to-emerald-400 transition-all duration-300 mb-4"
            >
              Kiran Khatodiya
            </button>
            <p className="text-slate-400 text-sm leading-relaxed">
              Software Engineer specializing in<br />
              high-performance .NET Core APIs
            </p>
          </div>

          {/* Social Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : '_self'}
                    rel={social.external ? 'noopener noreferrer' : ''}
                    className={`p-3 bg-slate-800/50 rounded-lg transition-all duration-300 ${social.color} hover:scale-110 hover:bg-slate-700/50 group`}
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Contact */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4">Quick Contact</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <div>
                <a 
                  href={`mailto:${about.contact.email}`}
                  className="hover:text-emerald-400 transition-colors duration-300"
                >
                  {about.contact.email}
                </a>
              </div>
              <div>
                <a 
                  href={`tel:${about.contact.phone}`}
                  className="hover:text-amber-400 transition-colors duration-300"
                >
                  {about.contact.phone}
                </a>
              </div>
              <div className="text-slate-500">India (Remote Available)</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-slate-400 text-sm flex items-center">
            <span>© {currentYear} Kiran Khatodiya. Made with</span>
            <Heart className="h-4 w-4 text-red-500 mx-1 animate-pulse" />
            <span>& React</span>
          </div>

          <div className="text-slate-400 text-sm">
            <span>Open to new opportunities</span>
            <span className="ml-2 inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          </div>
        </div>

        {/* Scroll to top button */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 group"
          aria-label="Scroll to top"
        >
          <svg 
            className="h-5 w-5 group-hover:-translate-y-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;