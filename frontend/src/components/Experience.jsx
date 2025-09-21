import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building, Calendar, CheckCircle } from 'lucide-react';
import portfolioData from '../data/mock';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Professional <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-slate-600 mb-6">
            My journey in building robust backend systems and APIs
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experience.map((job, index) => (
            <Card 
              key={job.id}
              className="group hover:shadow-2xl transition-all duration-500 backdrop-blur-sm bg-white/70 border-0 hover:-translate-y-1"
            >
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">
                      {job.title}
                    </CardTitle>
                    <div className="flex items-center space-x-2 text-slate-600">
                      <Building className="h-5 w-5" />
                      <span className="font-medium text-lg">{job.company}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-emerald-600" />
                    <Badge 
                      variant="outline"
                      className="bg-emerald-50 text-emerald-700 border-emerald-200 px-4 py-2 text-sm"
                    >
                      {job.period}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-6">
                  {/* Key Achievements */}
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mr-2" />
                      Key Achievements
                    </h4>
                    <div className="grid gap-4">
                      {job.achievements.map((achievement, achievementIndex) => (
                        <div 
                          key={achievementIndex}
                          className="flex items-start space-x-3 p-4 bg-gradient-to-r from-slate-50/50 to-emerald-50/30 rounded-lg hover:from-emerald-50/50 hover:to-slate-50/30 transition-all duration-300"
                        >
                          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <p className="text-slate-700 leading-relaxed">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Skills Highlight */}
                  <div className="border-t border-slate-200 pt-6">
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-emerald-600">ASP.NET Core</div>
                        <div className="text-sm text-slate-500">Primary Framework</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-amber-600">70%</div>
                        <div className="text-sm text-slate-500">Performance Gain</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-blue-600">APIs</div>
                        <div className="text-sm text-slate-500">Production Ready</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Career Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-emerald-50/50 to-white/50 border-emerald-100 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">2+</div>
              <div className="text-slate-600 font-medium">Years Experience</div>
            </CardContent>
          </Card>

          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-amber-50/50 to-white/50 border-amber-100 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-amber-600 mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
              <div className="text-slate-600 font-medium">APIs Delivered</div>
            </CardContent>
          </Card>

          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-blue-50/50 to-white/50 border-blue-100 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className="text-slate-600 font-medium">Projects Completed</div>
            </CardContent>
          </Card>

          <Card className="text-center backdrop-blur-sm bg-gradient-to-br from-purple-50/50 to-white/50 border-purple-100 hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-slate-600 font-medium">Code Review Rate</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;