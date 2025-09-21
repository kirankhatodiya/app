import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, Linkedin, Send, Download, MapPin } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import portfolioData from '../data/mock';

const Contact = () => {
  const { about } = portfolioData;
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock form submission - will be replaced with actual backend integration
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleDownloadResume = () => {
    // This will be implemented with actual resume download
    console.log('Download resume clicked');
    toast({
      title: "Resume Download",
      description: "Resume download functionality will be implemented with backend integration",
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Get In <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-slate-600 mb-6">
            Let's discuss how I can help build your next backend system
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="backdrop-blur-sm bg-white/70 border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">Let's Work Together</CardTitle>
                <p className="text-slate-600">
                  Ready to build something amazing? I'd love to hear about your project and discuss how my backend expertise can help bring your vision to life.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Contact Methods */}
                <div className="space-y-4">
                  <a
                    href={`mailto:${about.contact.email}`}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-emerald-50 transition-colors duration-300 group"
                  >
                    <div className="p-3 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-300">
                      <Mail className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Email</div>
                      <div className="text-slate-900 font-semibold">{about.contact.email}</div>
                    </div>
                  </a>

                  <a
                    href={`tel:${about.contact.phone}`}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-amber-50 transition-colors duration-300 group"
                  >
                    <div className="p-3 bg-amber-100 rounded-lg group-hover:bg-amber-200 transition-colors duration-300">
                      <Phone className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Phone</div>
                      <div className="text-slate-900 font-semibold">{about.contact.phone}</div>
                    </div>
                  </a>

                  <a
                    href={about.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-blue-50 transition-colors duration-300 group"
                  >
                    <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors duration-300">
                      <Linkedin className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">LinkedIn</div>
                      <div className="text-slate-900 font-semibold">Professional Network</div>
                    </div>
                  </a>

                  <div className="flex items-center space-x-4 p-4 rounded-lg bg-slate-50">
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <MapPin className="h-6 w-6 text-slate-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500 font-medium">Location</div>
                      <div className="text-slate-900 font-semibold">India (Remote Available)</div>
                    </div>
                  </div>
                </div>

                {/* Resume Download */}
                <div className="pt-6 border-t border-slate-200">
                  <Button
                    onClick={handleDownloadResume}
                    className="w-full bg-gradient-to-r from-emerald-600 to-amber-600 hover:from-emerald-700 hover:to-amber-700 text-white py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    Download Resume
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="backdrop-blur-sm bg-gradient-to-br from-emerald-50/50 to-amber-50/50 border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Why Work With Me?</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Response Time</span>
                    <span className="text-emerald-600 font-semibold">&lt; 24 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Project Success Rate</span>
                    <span className="text-emerald-600 font-semibold">100%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Code Quality</span>
                    <span className="text-emerald-600 font-semibold">Production Ready</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="backdrop-blur-sm bg-white/70 border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 flex items-center">
                <Send className="h-6 w-6 text-emerald-600 mr-2" />
                Send a Message
              </CardTitle>
              <p className="text-slate-600">
                Have a project in mind? Let's discuss the details.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className="bg-white/50 border-slate-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-white/50 border-slate-200 focus:border-emerald-400 focus:ring-emerald-400"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project requirements..."
                    rows={6}
                    required
                    className="bg-white/50 border-slate-200 focus:border-emerald-400 focus:ring-emerald-400 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;