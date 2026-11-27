import React, { useState } from 'react';
import { skillsData } from '../data/skillsData';
import { Code2, Terminal, Layers, Database, Wrench } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const getCategoryIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Code2 className="w-5 h-5" />;
      case 1:
        return <Terminal className="w-5 h-5" />;
      case 2:
        return <Layers className="w-5 h-5" />;
      case 3:
        return <Database className="w-5 h-5" />;
      default:
        return <Wrench className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t-2 border-black/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-black">
          <div>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 block mb-2">
              02 / Capabilities & Stack
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-black">
              Technical Skills
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-neutral-600 max-w-sm">
            Strictly verified from practical repositories, hackathons, and academic implementation. No arbitrary proficiency percentages.
          </div>
        </div>

        {/* Desktop & Tablet: Rich Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((cat, idx) => (
            <div
              key={cat.category}
              className="bg-[#F4F4F2] border-2 border-black rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-4">
                  <div className="flex items-center gap-2.5 font-black text-lg tracking-tight text-black uppercase">
                    {getCategoryIcon(idx)}
                    <span>{cat.category}</span>
                  </div>
                  <span className="font-mono text-xs text-neutral-500 font-bold">
                    [0{idx + 1}]
                  </span>
                </div>

                <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
                  {cat.description}
                </p>

                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group bg-white border border-neutral-300 rounded-xl p-3.5 hover:border-black transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sm text-black tracking-tight">
                          {skill.name}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 group-hover:bg-black transition-colors"></span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1.5 leading-snug">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                <span>Verified in repo code</span>
                <span className="font-bold text-black">{cat.skills.length} Items</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
