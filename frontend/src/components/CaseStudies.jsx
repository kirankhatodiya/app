import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ExternalLink, Code, Database, CheckCircle, ArrowRight } from 'lucide-react';
import portfolioData from '../data/mock';

const CaseStudies = () => {
  const { caseStudies, projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  const ProjectCard = ({ project }) => (
    <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm bg-white/70 border-0 overflow-hidden">
      <div className="relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            onClick={() => setSelectedProject(project)}
            variant="secondary"
            className="w-full bg-white/90 backdrop-blur-sm hover:bg-white text-slate-900"
          >
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-slate-600 mt-2">{project.summary}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 transition-colors duration-200"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="flex justify-between items-center text-sm text-slate-500">
              <span>Performance Impact</span>
              <span className="font-bold text-emerald-600">+70%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const DetailedCaseStudy = ({ project }) => {
    if (!project) return null;

    return (
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-slate-900">
            {project.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          {/* Hero Image */}
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} className="bg-white/90 text-slate-900">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Project Overview */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-emerald-600" />
                  <span>Project Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{project.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="h-5 w-5 text-amber-600" />
                  <span>Tech Stack</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {project.tech.map((tech) => (
                    <div key={tech} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      <span className="text-slate-700">{tech}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Features */}
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Technical Highlights */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {project.technicalHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                    <Code className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Outcomes */}
          <Card>
            <CardHeader>
              <CardTitle>Outcomes & Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {project.outcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    );
  };

  return (
    <section id="case-studies" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Case <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">Studies</span>
          </h2>
          <p className="text-xl text-slate-600 mb-6">
            Detailed look at projects that showcase my technical expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Additional Projects Preview */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            More Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-lg transition-all duration-300 backdrop-blur-sm bg-white/70 border-0">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">
                        {project.title}
                      </h4>
                      <p className="text-slate-600 text-sm mt-1">{project.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.tech.slice(0, 2).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.tech.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Case Study Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DetailedCaseStudy project={selectedProject} />
      </Dialog>
    </section>
  );
};

export default CaseStudies;