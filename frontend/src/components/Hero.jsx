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
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start order-1 lg:order-1">
            <div className="relative group">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400/20 to-amber-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Glass morphism frame */}
              <div className="relative backdrop-blur-sm bg-white/20 p-6 rounded-full border border-white/30 shadow-2xl">
                <img
                  src={hero.profileImage}
                  alt="Kiran Khatodiya"
                  className="w-80 h-80 rounded-full object-cover shadow-lg transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-2">
            <div className="space-y-6">
              {/* Name with animation */}
              <div className="space-y-2">
                <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  <span className="bg-gradient-to-r from-slate-900 to-emerald-700 bg-clip-text text-transparent">
                    {hero.name}
                  </span>
                </h1>
              </div>

              {/* Title */}
              <div className="space-y-4">
                <h2 className="text-2xl lg:text-3xl font-semibold text-emerald-600">
                  {hero.title}
                </h2>
                <p className="text-xl text-slate-600 max-w-lg">
                  {hero.subtitle}
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
                <Button
                  onClick={() => scrollToSection('case-studies')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  View Case Studies
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                
                <Button
                  onClick={handleDownloadResume}
                  variant="outline"
                  className="border-2 border-slate-300 hover:border-amber-400 text-slate-700 hover:text-amber-600 px-8 py-3 text-lg font-medium rounded-lg hover:shadow-lg transition-all duration-300 group backdrop-blur-sm bg-white/50"
                >
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download Resume
                </Button>
              </div>

              {/* Scroll indicator */}
              <div className="pt-12 hidden lg:block">
                <div className="flex items-center space-x-2 text-slate-500">
                  <div className="w-6 h-px bg-gradient-to-r from-transparent to-slate-300"></div>
                  <span className="text-sm font-medium">Scroll to explore</span>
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