import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Download } from 'lucide-react';
import portfolioData from '../data/mock';

const Hero = () => {
  const { hero } = portfolioData;

  const handleDownloadResume = () => {
    // This will be implemented with actual resume link
    console.log('Download resume clicked');
    // For now, just show an alert
    alert('Resume download functionality will be implemented with backend integration');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 px-4 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start order-1 lg:order-1">
            <div className="relative group">
              {/* Glow effect background */}
              <div className="absolute -inset-12 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-emerald-500/10 rounded-full blur-3xl group-hover:blur-[60px] transition-all duration-700 opacity-60"></div>
              
              {/* Glass morphism container */}
              <div className="relative backdrop-blur-xl bg-white/30 border border-white/40 shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-full p-6 hover:bg-white/40">
                {/* Inner shadow ring */}
                <div className="relative rounded-full overflow-hidden ring-4 ring-white/50 ring-offset-4 ring-offset-transparent">
                  <img
                    src={hero.profileImage}
                    alt="Kiran Khatodiya"
                    className="w-80 h-80 rounded-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Glass overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 rounded-full"></div>
                </div>
              </div>
              
              {/* Accent border */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 group-hover:border-emerald-500/30 transition-all duration-500 pointer-events-none"></div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-2">
            <div className="space-y-6">
              {/* Name with clean styling */}
              <div className="space-y-2">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {hero.name}
                </h1>
              </div>

              {/* Title */}
              <div className="space-y-4">
                <h2 className="text-2xl lg:text-3xl font-semibold text-emerald-600">
                  {hero.title}
                </h2>
                <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                  {hero.subtitle}
                </p>
              </div>

              {/* CTAs with consistent styling */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
                <Button
                  onClick={() => scrollToSection('case-studies')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  View Case Studies
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                
                <Button
                  onClick={handleDownloadResume}
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-emerald-600 text-gray-700 hover:text-emerald-600 px-8 py-3 text-lg font-medium rounded-lg hover:shadow-md transition-all duration-300 group bg-white/80"
                >
                  <Download className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                  Download Resume
                </Button>
              </div>

              {/* Clean scroll indicator */}
              <div className="pt-12 hidden lg:block">
                <div className="flex items-center space-x-2 text-gray-400">
                  <div className="w-8 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                  <span className="text-sm font-medium">Scroll to explore</span>
                  <div className="w-8 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;