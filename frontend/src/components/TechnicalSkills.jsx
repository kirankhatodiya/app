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
      accent: "emerald"
    },
    {
      title: "Backend",
      icon: Database,
      skills: skills.backend,
      accent: "emerald"
    },
    {
      title: "Frontend",
      icon: Globe,
      skills: skills.frontend,
      accent: "emerald"
    },
    {
      title: "Frameworks & Libraries",
      icon: Layers,
      skills: skills.frameworks,
      accent: "emerald"
    },
    {
      title: "Database & Tools",
      icon: Monitor,
      skills: skills.database,
      accent: "emerald"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Technologies and tools I work with to build robust applications
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            
            return (
              <Card 
                key={category.title}
                className="group hover:shadow-xl transition-all duration-500 border-gray-100 bg-white hover:-translate-y-1"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-emerald-50 group-hover:bg-emerald-100 transition-colors duration-300">
                      <IconComponent className="h-6 w-6 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl text-gray-900 group-hover:text-emerald-600 transition-colors duration-300">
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
                        className="bg-gray-50 text-gray-700 border-gray-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all duration-300 cursor-default"
                        style={{
                          animationDelay: `${(index * 100) + (skillIndex * 50)}ms`
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Clean skill count indicator */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>Skills</span>
                      <span className="font-medium text-emerald-600">{category.skills.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Consistent Technical Highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2">70%</div>
              <div className="text-gray-700 font-medium">Performance Optimization</div>
              <div className="text-sm text-gray-500 mt-1">Database query improvements</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2">5+</div>
              <div className="text-gray-700 font-medium">Technologies Mastered</div>
              <div className="text-sm text-gray-500 mt-1">Full-stack development</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2">100%</div>
              <div className="text-gray-700 font-medium">API Reliability</div>
              <div className="text-sm text-gray-500 mt-1">Production-ready systems</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;