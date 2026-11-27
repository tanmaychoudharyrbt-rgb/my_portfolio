import React from 'react';
import { Terminal, Cpu, GitFork, Award, BookOpen, Sparkles, MapPin } from 'lucide-react';

export default function About() {
  const philosophies = [
    {
      title: "Algorithmic Rigor & Clean Systems",
      desc: "Code isn't just about output—it's about computational efficiency, structure, and readability. I focus on understanding underlying data structures and time complexities rather than relying on surface-level abstractions."
    },
    {
      title: "AI as a Force Multiplier",
      desc: "Rather than letting AI think for me, I use local LLMs and agentic tools to accelerate prototyping, explore architectural alternatives, and test hypotheses that would otherwise take days."
    },
    {
      title: "Learning in Public & Building",
      desc: "The fastest way to grow is under pressure: shipping functional tools at hackathons, submitting pull requests to open-source codebases, and building projects that solve genuine annoyances."
    }
  ];

  return (
    <section id="about" className="w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t-2 border-black/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-black">
          <div>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 block mb-2">
              01 / Profile & Narrative
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-black">
              About Me
            </h2>
          </div>
          <div className="mt-4 md:mt-0 text-left md:text-right font-mono text-xs text-neutral-600">
            <p className="flex items-center md:justify-end gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-black" /> Pune, India
            </p>
            <p className="text-neutral-500 mt-1">NST ADYPU · First-Year Computer Science</p>
          </div>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main Biography Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-neutral-800 leading-relaxed font-normal">
            <p className="text-xl sm:text-2xl font-bold text-black tracking-tight leading-snug">
              I am a first-year Computer Science student at Newton School of Technology (ADYPU, Pune), driven by a genuine curiosity for how computation works beneath the surface.
            </p>

            <p>
              My path in programming started with breaking down problems into modular logic. I enjoy the intellectual craftsmanship of writing code: dissecting why an algorithm scales or falters, understanding how runtime systems handle state, and refining logic so it is concise, resilient, and elegant.
            </p>

            <p>
              Right now, I am particularly intrigued by the intersection of traditional software engineering and artificial intelligence. I don't treat AI as a shortcut to bypass fundamental learning; instead, I treat it as a powerful development instrument. From running local open-weight models through Ollama to building Socket-based Slack event listeners, I explore how intelligence pipelines can automate tedious workflows and extract order from chaotic streams of data.
            </p>

            <p>
              Outside academic lectures, I test my abilities in practical environments: participating in hackathons like Hacktoberfest Pune, dissecting and contributing to open-source repositories, and systematically building tools that solve immediate, tangible problems. Every project is an opportunity to strengthen my core fundamentals while exploring new territories in systems, data, and interactive engineering.
            </p>

            {/* Quick Metadata Box */}
            <div className="pt-6 border-t border-neutral-300 grid grid-cols-2 sm:grid-cols-3 gap-6 font-mono text-xs">
              <div>
                <span className="text-neutral-500 block uppercase">Current Focus</span>
                <span className="font-bold text-black mt-1 block">Algorithms & Systems</span>
              </div>
              <div>
                <span className="text-neutral-500 block uppercase">Primary Languages</span>
                <span className="font-bold text-black mt-1 block">Python & Java</span>
              </div>
              <div>
                <span className="text-neutral-500 block uppercase">Collaborative Track</span>
                <span className="font-bold text-black mt-1 block">Open Source & Hackathons</span>
              </div>
            </div>
          </div>

          {/* Right Column: Education Timeline & Engineering Philosophy (5 cols) */}
          <div className="lg:col-span-5 space-y-10">
            {/* Education Timeline */}
            <div className="bg-[#F4F4F2] border-2 border-black rounded-2xl p-6 sm:p-8 shadow-md">
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-black" />
                <h3 className="font-black text-xl tracking-tight uppercase text-black">
                  Education Timeline
                </h3>
              </div>

              <div className="space-y-6 relative border-l-2 border-black/20 ml-2 pl-6">
                {/* Newton School of Technology */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-black border-2 border-[#F4F4F2]"></div>
                  <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-wider block">
                    2026 — Present
                  </span>
                  <h4 className="font-extrabold text-base text-black mt-1">
                    Newton School of Technology, ADYPU, Pune
                  </h4>
                  <p className="text-sm text-neutral-700 mt-1 font-medium">
                    B.Tech Computer Science — First Year
                  </p>
                  <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                    Coursework focusing on algorithmic foundations, data structures, discrete computational logic, and collaborative software sprints.
                  </p>
                </div>

                {/* St. Mary's Junior College */}
                <div className="relative pt-2">
                  <div className="absolute -left-[31px] top-3.5 w-3 h-3 rounded-full bg-neutral-400 border-2 border-[#F4F4F2]"></div>
                  <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-wider block">
                    Previous Education
                  </span>
                  <h4 className="font-extrabold text-base text-black mt-1">
                    St. Mary's Junior College
                  </h4>
                  <p className="text-sm text-neutral-700 mt-1 font-medium">
                    Computer Science Specialization (Classes 11 & 12)
                  </p>
                  <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                    Early foundation in programming syntax, relational data concepts, and computer logic.
                  </p>
                </div>
              </div>
            </div>

            {/* Development Principles */}
            <div className="bg-[#121212] text-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-md">
              <h3 className="font-black text-xl tracking-tight uppercase mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-neutral-400" />
                Engineering Principles
              </h3>

              <div className="space-y-5">
                {philosophies.map((item, idx) => (
                  <div key={idx} className="pb-4 border-b border-white/10 last:border-0 last:pb-0">
                    <h4 className="font-bold text-sm tracking-tight text-white mb-1">
                      {idx + 1}. {item.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
