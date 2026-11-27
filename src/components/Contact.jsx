import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "tanmaychoudhary.rbt@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="w-full py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t-2 border-black/10">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-black">
          <div>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 block mb-2">
              05 / Conversation & Collaboration
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-black">
              Get in Touch
            </h2>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-neutral-600">
            Available for hackathons, open-source projects, and technical discussions.
          </div>
        </div>

        {/* Large Statement Panel */}
        <div className="bg-[#121212] text-white border-[3px] border-black rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 md:p-16 lg:p-20 shadow-2xl relative overflow-hidden">
          {/* Subtle Graphic Backdrop */}
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl relative z-10 space-y-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-400 block">
              ● Open for ambitious collaborations
            </span>

            <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight">
              Have something interesting to build?
            </h3>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
              Whether you are working on an open-source initiative, organizing a hackathon team, discussing algorithms, or exploring AI-assisted developer tools—my inbox is always open.
            </p>

            {/* Email Action Bar */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-black font-extrabold text-sm sm:text-base hover:bg-neutral-200 transition-colors shadow-lg"
              >
                <Mail className="w-4 h-4 text-black" />
                <span>{email}</span>
                <ArrowUpRight className="w-4 h-4 text-black" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs sm:text-sm font-semibold transition-colors"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-neutral-300" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
            {/* GitHub Card */}
            <a
              href="https://github.com/tanmaychoudharyrbt-rgb"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <GithubIcon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-sm text-white">GitHub</p>
                  <p className="font-mono text-xs text-neutral-400">@tanmaychoudharyrbt-rgb</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/tanmay-choudhary-0a72963ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <LinkedinIcon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-bold text-sm text-white">LinkedIn</p>
                  <p className="font-mono text-xs text-neutral-400">Tanmay Choudhary</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
            </a>

            {/* Location Card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-neutral-400 shrink-0" />
              <div>
                <p className="font-bold text-sm text-white">Base Location</p>
                <p className="font-mono text-xs text-neutral-400">Pune, Maharashtra, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
