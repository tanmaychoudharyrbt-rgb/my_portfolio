import React from 'react';
import { experienceData } from '../data/experienceData';
import { Award, GitPullRequest, GraduationCap, Calendar, Compass } from 'lucide-react';

export default function Experience() {
  const getItemIcon = (index) => {
    switch (index) {
      case 0:
        return <Award className="w-5 h-5 text-black" />;
      case 1:
        return <GitPullRequest className="w-5 h-5 text-black" />;
      case 2:
        return <GraduationCap className="w-5 h-5 text-black" />;
      default:
        return <Compass className="w-5 h-5 text-black" />;
    }
  };

  return (
    <section id="experience" className="w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t-2 border-black/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-black">
          <div>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 block mb-2">
              04 / Timeline & Experience
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-black">
              Journey & Involvement
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-neutral-600 max-w-sm">
            Honest record of hackathons, open-source collaborative codebases, and academic progression.
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l-2 border-black/30 ml-4 sm:ml-8 md:ml-12 pl-6 sm:pl-10 space-y-12 sm:space-y-16">
          {experienceData.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#E7E7E5] border-[3px] border-black flex items-center justify-center group-hover:scale-125 group-hover:bg-black transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-black group-hover:bg-white transition-colors"></span>
              </div>

              {/* Content Card */}
              <div className="bg-[#F4F4F2] border-2 border-black rounded-2xl p-6 sm:p-8 shadow-sm group-hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/10">
                  <div className="flex items-center gap-2">
                    {getItemIcon(index)}
                    <span className="font-extrabold text-lg sm:text-xl text-black tracking-tight">
                      {item.role}
                    </span>
                  </div>
                  <span className="font-mono text-xs sm:text-sm font-bold bg-neutral-200 border border-neutral-300 text-black px-3 py-1 rounded-full">
                    {item.period}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-bold text-sm sm:text-base text-neutral-900">
                    {item.organization}
                  </p>
                  <p className="font-mono text-xs text-neutral-600 mt-0.5 font-medium">
                    Focus: {item.project}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-neutral-700 mt-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono font-semibold px-2.5 py-1 bg-white border border-neutral-300 rounded text-neutral-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
