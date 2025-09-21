import React from 'react';
import { Card, CardContent } from './ui/card';
import { Mail, Phone, Linkedin, User } from 'lucide-react';
import portfolioData from '../data/mock';

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="bg-white border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-emerald-50 rounded-full">
                    <User className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">Professional Journey</h3>
                </div>
                
                <div className="prose prose-lg text-gray-600 leading-relaxed">
                  <p>{about.description}</p>
                </div>

                {/* Clean stats */}
                <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">70%</div>
                    <div className="text-sm text-gray-500 font-medium">Performance Improvement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">2+</div>
                    <div className="text-sm text-gray-500 font-medium">Years Experience</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Sidebar */}
          <div className="space-y-6">
            <Card className="bg-white border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Get In Touch</h3>
                
                <div className="space-y-4">
                  <a
                    href={`mailto:${about.contact.email}`}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-emerald-50 transition-colors duration-300 group"
                  >
                    <div className="p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300">
                      <Mail className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Email</div>
                      <div className="text-gray-900 font-medium">{about.contact.email}</div>
                    </div>
                  </a>

                  <a
                    href={`tel:${about.contact.phone}`}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 group"
                  >
                    <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-gray-200 transition-colors duration-300">
                      <Phone className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Phone</div>
                      <div className="text-gray-900 font-medium">{about.contact.phone}</div>
                    </div>
                  </a>

                  <a
                    href={about.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-emerald-50 transition-colors duration-300 group"
                  >
                    <div className="p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300">
                      <Linkedin className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">LinkedIn</div>
                      <div className="text-gray-900 font-medium">Connect with me</div>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Quick Facts */}
            <Card className="bg-gray-50/50 border-gray-100 shadow-md">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Facts</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Primary Language</span>
                    <span className="text-gray-900 font-medium">C#</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Specialization</span>
                    <span className="text-gray-900 font-medium">Backend APIs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Experience</span>
                    <span className="text-gray-900 font-medium">2+ years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Location</span>
                    <span className="text-gray-900 font-medium">India</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;