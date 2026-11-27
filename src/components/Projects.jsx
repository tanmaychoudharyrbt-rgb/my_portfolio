import React, { useState } from 'react';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import { ExternalLink, ArrowUpRight, CheckCircle, Terminal, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t-2 border-black/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-black">
          <div>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 block mb-2">
              03 / Selected Case Studies
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-black">
              Featured Projects
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-neutral-600 max-w-sm">
            Curated selection of practical software, open-source pull requests, and creative development experiments.
          </div>
        </div>

        {/* Project List: Alternating Horizontal Editorial Sections */}
        <div className="space-y-12 sm:space-y-16">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="bg-[#F4F4F2] border-[2.5px] border-black rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="p-6 sm:p-10 md:p-12 lg:p-14">
                  {/* Top Bar with Number, Type & Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/15">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base sm:text-xl font-black tracking-tight text-black">
                        [ {project.number} ]
                      </span>
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-600">
                        {project.type}
                      </span>
                    </div>

                    {project.tagline && (
                      <span className="px-3.5 py-1 bg-black text-white rounded-full font-mono text-xs font-semibold">
                        ★ {project.tagline}
                      </span>
                    )}
                  </div>

                  {/* Main Project Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-8 items-start">
                    {/* Left: Titles & Summary (7 cols) */}
                    <div className="lg:col-span-7 space-y-5">
                      <div>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-black leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-base sm:text-lg font-bold text-neutral-700 mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Problem / Solution Snapshot */}
                      <div className="bg-white/80 border border-neutral-300 rounded-xl p-4.5 space-y-2 text-xs sm:text-sm">
                        <p className="text-neutral-800">
                          <strong className="text-black font-mono uppercase text-xs block mb-1">Problem:</strong>
                          {project.problem}
                        </p>
                      </div>

                      {/* Personal Contributions Highlight */}
                      <div className="pt-2">
                        <span className="font-mono text-xs uppercase font-bold text-neutral-500 block mb-2">
                          My Specific Contributions:
                        </span>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-800">
                          {project.myContribution.slice(0, 3).map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="font-mono text-black font-bold">›</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right: Tech Stack & Actions (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 bg-neutral-100/90 border border-neutral-300/80 rounded-2xl p-6">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-500 block mb-3">
                          Verified Technologies
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-white border border-neutral-300 rounded-md text-xs font-mono font-bold text-black"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Project Takeaway */}
                      {project.highlights && project.highlights.length > 0 && (
                        <div>
                          <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-500 block mb-2">
                            Key Architectural Highlights
                          </span>
                          <div className="space-y-1.5">
                            {project.highlights.slice(0, 2).map((h, i) => (
                              <p key={i} className="text-xs text-neutral-700 font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0"></span>
                                {h}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="pt-4 border-t border-neutral-300 flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="px-5 py-2.5 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
                        >
                          Deep Dive Case Study
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-full bg-white border border-black/20 text-black text-xs font-bold hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            Repository
                          </a>
                        )}

                        {project.upstream && (
                          <a
                            href={project.upstream}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 text-xs font-mono text-neutral-600 hover:text-black flex items-center gap-1"
                            title="Upstream Project"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Upstream
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Deep-Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
