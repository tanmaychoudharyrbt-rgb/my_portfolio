import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Card */}
      <div
        className="bg-[#F4F4F2] border-[3px] border-black rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#F4F4F2] border-b-2 border-black/10 px-6 sm:px-8 py-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold bg-black text-white px-2.5 py-1 rounded-md">
              PROJECT {project.number}
            </span>
            <span className="font-mono text-xs font-semibold text-neutral-600">
              {project.type}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 md:p-10 space-y-8">
          <div>
            <h3 id="modal-title" className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black">
              {project.title}
            </h3>
            <p className="text-base sm:text-lg font-medium text-neutral-700 mt-1">
              {project.subtitle}
            </p>
            {project.tagline && (
              <p className="inline-block mt-3 px-3 py-1 bg-black text-white text-xs font-mono rounded-full font-semibold">
                ★ {project.tagline}
              </p>
            )}
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-neutral-300 rounded-2xl p-6">
            <div>
              <h4 className="font-mono text-xs uppercase font-bold text-neutral-500 mb-2 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-neutral-700" /> Problem Space
              </h4>
              <p className="text-sm text-neutral-800 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase font-bold text-neutral-500 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-neutral-700" /> Architectural Solution
              </h4>
              <p className="text-sm text-neutral-800 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Personal Contribution Breakdown */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-600 mb-4">
              My Specific Verified Engineering Contributions
            </h4>
            <div className="space-y-3">
              {project.myContribution.map((point, i) => (
                <div key={i} className="flex items-start gap-3 bg-neutral-100 border border-neutral-300/80 rounded-xl p-3.5">
                  <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <p className="text-sm text-neutral-900 leading-snug font-medium">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-600 mb-3">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-neutral-200 border border-neutral-400/60 rounded-lg text-xs font-mono font-bold text-black"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-6 border-t-2 border-black/10 flex flex-wrap items-center gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-neutral-800 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                View Repository on GitHub
              </a>
            )}
            {project.upstream && (
              <a
                href={project.upstream}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-neutral-200 text-black border border-black/20 px-5 py-3 rounded-full text-sm font-bold hover:bg-neutral-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Original Upstream
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
