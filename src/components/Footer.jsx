import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-12 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#E7E7E5] border-t border-black/15 text-xs text-neutral-600 font-mono">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left Copyright */}
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="font-bold text-black">© 2026 Tanmay Choudhary.</span>
          <span className="hidden sm:inline text-neutral-500">All rights reserved.</span>
        </div>

        {/* Center: Repository and Stack details */}
        <div className="text-center text-neutral-500">
          <span>React · Vite · Tailwind CSS · Editorial B&amp;W Aesthetic</span>
        </div>

        {/* Right: Scroll to top */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/tanmaychoudharyrbt-rgb/my_portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black transition-colors flex items-center gap-1"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>my_portfolio</span>
          </a>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-black/20 bg-white/60 hover:bg-black hover:text-white transition-all text-black font-semibold"
            aria-label="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
