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
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 px-4 pt-16 md:pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Profile Image - Mobile Responsive */}
          <div className="flex justify-center lg:justify-start order-1 lg:order-1">
            <div className="relative group">
              {/* Glow effect background - responsive */}
              <div className="absolute -inset-6 md:-inset-8 lg:-inset-12 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-emerald-500/10 rounded-full blur-2xl md:blur-3xl group-hover:blur-[40px] md:group-hover:blur-[60px] transition-all duration-700 opacity-60"></div>
              
              {/* Glass morphism container - responsive sizing */}
              <div className="relative backdrop-blur-xl bg-white/30 border border-white/40 shadow-xl md:shadow-2xl hover:shadow-2xl md:hover:shadow-3xl transition-all duration-500 rounded-full p-3 md:p-4 lg:p-6 hover:bg-white/40">
                {/* Inner shadow ring - responsive */}
                <div className="relative rounded-full overflow-hidden ring-2 md:ring-4 ring-white/50 ring-offset-2 md:ring-offset-4 ring-offset-transparent">
                  <img
                    src={hero.profileImage}
                    alt="Kiran Khatodiya"
                    className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Glass overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 rounded-full"></div>
                </div>
              </div>
              
              {/* Accent border - responsive */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 group-hover:border-emerald-500/30 transition-all duration-500 pointer-events-none"></div>
            </div>
          </div>

          {/* Content - Mobile Responsive */}
          <div className="text-center lg:text-left order-2 lg:order-2 px-4 sm:px-0">
            <div className="space-y-4 md:space-y-6">
              {/* Name with responsive sizing */}
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {hero.name}
                </h1>
              </div>

              {/* Title - responsive */}
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-emerald-600">
                  {hero.title}
                </h2>
                <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-lg leading-relaxed mx-auto lg:mx-0">
                  {hero.subtitle}
                </p>
              </div>

              {/* CTAs - Mobile responsive */}
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start pt-4 md:pt-6 max-w-md mx-auto lg:max-w-none lg:mx-0">
                <Button
                  onClick={() => scrollToSection('case-studies')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 md:px-8 py-2.5 md:py-3 text-base md:text-lg font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group w-full sm:w-auto"
                >
                  View Case Studies
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                
                <Button
                  onClick={handleDownloadResume}
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-emerald-600 text-gray-700 hover:text-emerald-600 px-6 md:px-8 py-2.5 md:py-3 text-base md:text-lg font-medium rounded-lg hover:shadow-md transition-all duration-300 group bg-white/80 w-full sm:w-auto"
                >
                  <Download className="mr-2 h-4 w-4 md:h-5 md:w-5 group-hover:animate-pulse" />
                  Download Resume
                </Button>
              </div>

              {/* Clean scroll indicator - hidden on mobile */}
              <div className="pt-8 md:pt-12 hidden lg:block">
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