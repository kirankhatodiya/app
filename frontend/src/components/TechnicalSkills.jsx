import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Database, Globe, Layers, Monitor } from 'lucide-react';
import portfolioData from '../data/mock';

const TechnicalSkills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      skills: skills.languages,
      color: "emerald",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      title: "Backend",
      icon: Database,
      skills: skills.backend,
      color: "amber",
      gradient: "from-amber-500 to-orange-600"
    },
    {
      title: "Frontend",
      icon: Globe,
      skills: skills.frontend,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: skills.frameworks,
      color: "purple",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Database & Tools",
      icon: Monitor,
      skills: skills.database,
      color: "slate",
      gradient: "from-slate-600 to-gray-700"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      emerald: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
      amber: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
      blue: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100",
      purple: "border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100",
      slate: "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
    };
    return colorMap[color] || colorMap.slate;
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Technical <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-slate-600 mb-6">
            Technologies and tools I work with to build robust applications
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            
            return (
              <Card 
                key={category.title}
                className="group hover:shadow-2xl transition-all duration-500 border-0 backdrop-blur-sm bg-white/70 hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.gradient} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`${getColorClasses(category.color)} transition-all duration-300 hover:scale-105 cursor-default`}
                        style={{
                          animationDelay: `${(index * 100) + (skillIndex * 50)}ms`
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Skill count indicator */}
                  <div className="mt-4 pt-3 border-t border-slate-200">
                    <div className="flex justify-between items-center text-sm text-slate-500">
                      <span>Skills</span>
                      <span className="font-medium">{category.skills.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Technical Highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-emerald-50/50 to-white/50 border-emerald-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2">70%</div>
              <div className="text-slate-600 font-medium">Performance Optimization</div>
              <div className="text-sm text-slate-500 mt-1">Database query improvements</div>
            </CardContent>
          </Card>

          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-amber-50/50 to-white/50 border-amber-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-amber-600 mb-2">5+</div>
              <div className="text-slate-600 font-medium">Technologies Mastered</div>
              <div className="text-sm text-slate-500 mt-1">Full-stack development</div>
            </CardContent>
          </Card>

          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-blue-50/50 to-white/50 border-blue-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-slate-600 font-medium">API Reliability</div>
              <div className="text-sm text-slate-500 mt-1">Production-ready systems</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;