import React from 'react';
import { ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from './Icons';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen w-full flex items-center justify-center p-2.5 sm:p-5 md:p-7 lg:p-9 bg-[#E7E7E5] relative select-none"
    >
      {/* Outer Card Frame — Full-screen, Clean, High-Impact Frame */}
      <div
        className="w-full max-w-[1500px] h-[94vh] min-h-[680px] max-h-[1020px] bg-[#E5E5E5] border-[2.5px] sm:border-[3.5px] border-[#111111] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] hero-frame relative flex flex-col justify-between overflow-hidden shadow-2xl"
      >
        {/* Top Minimal Navigation Bar */}
        <header className="w-full px-5 sm:px-8 md:px-12 py-4 sm:py-5 flex items-center justify-between z-30 shrink-0">
          {/* Left copyright / identity */}
          <div className="flex items-center gap-2">
            <a
              href="#hero"
              className="text-xs sm:text-sm font-semibold tracking-tight text-[#111111] flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
              © Tanmay Choudhary
            </a>
          </div>

          {/* Right section links */}
          <nav className="flex items-center gap-6 sm:gap-10 md:gap-14 text-xs sm:text-sm font-semibold tracking-tight text-[#111111]">
            <a
              href="#about"
              className="hover:opacity-60 transition-opacity py-1 px-1.5"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:opacity-60 transition-opacity py-1 px-1.5"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:opacity-60 transition-opacity py-1 px-1.5"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* Central Hero Body — Maximized Portrait & TANMAY CHOUDHARY Typography */}
        <div className="relative flex-1 w-full flex items-end justify-center overflow-hidden px-2 sm:px-4">
          <img
            src="/images/tanmay-hero-artwork-seamless.jpg"
            alt="Tanmay Choudhary"
            className="h-full w-auto max-w-[98%] sm:max-w-[95%] lg:max-w-[92%] object-contain object-bottom select-none pointer-events-none drop-shadow-sm"
          />
        </div>

        {/* Bottom Hero Bar — Clean Social Icons & Professional Title */}
        <footer className="w-full px-5 sm:px-8 md:px-12 py-4 sm:py-6 flex items-end justify-between z-30 shrink-0">
          {/* Left: Vertically aligned social links */}
          <div className="flex flex-col gap-2.5 sm:gap-3 text-[#111111]">
            <a
              href="https://github.com/tanmaychoudharyrbt-rgb"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:scale-120 hover:text-black transition-transform"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/tanmay-choudhary-0a72963ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:scale-120 hover:text-black transition-transform"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="mailto:tanmaychoudhary.rbt@gmail.com"
              className="p-1 hover:scale-120 hover:text-black transition-transform"
              aria-label="Send Email"
              title="Email: tanmaychoudhary.rbt@gmail.com"
            >
              <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="#contact"
              className="p-1 hover:scale-120 hover:text-black transition-transform"
              aria-label="Get in Touch"
              title="Get in Touch"
            >
              <XIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>

          {/* Center hint: Subtle scroll prompt */}
          <a
            href="#about"
            className="hidden lg:flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-600 hover:text-black transition-colors"
          >
            <span>Explore Portfolio</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>

          {/* Right: Two-line professional title */}
          <div className="text-right">
            <p className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#111111] leading-none uppercase">
              Web Developer
            </p>
            <p className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#111111] leading-none uppercase mt-1 sm:mt-1.5">
              & Designer
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
