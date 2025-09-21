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
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            My journey in building robust backend systems and APIs
          </p>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experience.map((job, index) => (
            <Card 
              key={job.id}
              className="group hover:shadow-xl transition-all duration-500 bg-white border-gray-100 hover:-translate-y-1"
            >
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl text-gray-900 group-hover:text-emerald-600 transition-colors duration-300">
                      {job.title}
                    </CardTitle>
                    <div className="flex items-center space-x-2 text-gray-600">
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
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mr-2" />
                      Key Achievements
                    </h4>
                    <div className="grid gap-4">
                      {job.achievements.map((achievement, achievementIndex) => (
                        <div 
                          key={achievementIndex}
                          className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300"
                        >
                          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700 leading-relaxed">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Skills Highlight - Consistent colors */}
                  <div className="border-t border-gray-100 pt-6">
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-emerald-600">ASP.NET Core</div>
                        <div className="text-sm text-gray-500">Primary Framework</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-emerald-600">70%</div>
                        <div className="text-sm text-gray-500">Performance Gain</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-emerald-600">APIs</div>
                        <div className="text-sm text-gray-500">Production Ready</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Career Stats - Consistent emerald color */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">2+</div>
              <div className="text-gray-700 font-medium">Years Experience</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
              <div className="text-gray-700 font-medium">APIs Delivered</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className="text-gray-700 font-medium">Projects Completed</div>
            </CardContent>
          </Card>

          <Card className="text-center bg-gray-50/50 border-gray-100 hover:shadow-md transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-gray-700 font-medium">Code Review Rate</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;