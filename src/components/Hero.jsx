import React, { useState } from 'react';
import { Mail, ArrowDown, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-8 lg:p-10 bg-[#E7E7E5] relative select-none"
    >
      {/* Outer Card Frame */}
      <div
        className="w-full max-w-[1440px] h-[92vh] min-h-[680px] max-h-[960px] bg-[#F4F4F2] border-[2.5px] sm:border-[3.5px] border-[#111111] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] hero-frame relative flex flex-col justify-between overflow-hidden shadow-2xl"
      >
        {/* Top Minimal Navigation Bar */}
        <header className="w-full px-5 sm:px-8 md:px-10 py-4 sm:py-5 flex items-center justify-between z-30 shrink-0">
          {/* Left copyright / identity */}
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#111111] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
              © Tanmay Choudhary
            </span>
          </div>

          {/* Right section links */}
          <nav className="flex items-center gap-5 sm:gap-8 md:gap-12 text-xs sm:text-sm font-semibold tracking-tight text-[#111111]">
            <a
              href="#about"
              className="hover:opacity-60 transition-opacity"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:opacity-60 transition-opacity"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:opacity-60 transition-opacity"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* Central Hero Body: TANMAY on Line 1, Clear Portrait Center, CHOUDHARY on Line 2 */}
        <div className="relative flex-1 w-full flex flex-col items-center justify-center py-1 sm:py-2 px-2 z-10">
          {/* Line 1: TANMAY (Top Centered) */}
          <div className="w-full text-center z-20 pointer-events-none shrink-0">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[6.2vw] xl:text-[6.8vw] font-black tracking-[-0.04em] leading-none text-[#111111] uppercase text-center">
              TANMAY
            </h1>
          </div>

          {/* Central Portrait Container (Bright, Clear, High-Fidelity) */}
          <div className="relative z-10 w-full max-h-[340px] sm:max-h-[380px] md:max-h-[420px] lg:max-h-[440px] flex items-center justify-center -my-2 sm:-my-3 md:-my-4 pointer-events-none">
            {!imgError ? (
              <img
                src="/images/tanmay-portrait-bright.jpg"
                alt="Tanmay Choudhary Portrait"
                onError={() => setImgError(true)}
                className="h-full max-h-[340px] sm:max-h-[380px] md:max-h-[420px] lg:max-h-[440px] w-auto max-w-[80vw] sm:max-w-none object-contain object-center drop-shadow-xl rounded-2xl border border-black/10"
              />
            ) : (
              /* Fallback Placeholder */
              <div className="h-full w-full max-w-sm bg-neutral-200 border-2 border-dashed border-neutral-400 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-neutral-600">
                <p className="font-mono text-sm uppercase tracking-wider font-bold">Portrait Placeholder</p>
                <p className="text-xs mt-2">Place image at: public/images/tanmay-portrait-bright.jpg</p>
              </div>
            )}
          </div>

          {/* Line 2: CHOUDHARY (Bottom Centered) */}
          <div className="w-full text-center z-20 pointer-events-none shrink-0">
            <h2 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[6.2vw] xl:text-[6.8vw] font-black tracking-[-0.04em] leading-none text-[#111111] uppercase text-center">
              CHOUDHARY
            </h2>
          </div>
        </div>

        {/* Bottom Hero Bar: Social Icons Left, Professional Title Right */}
        <footer className="w-full px-5 sm:px-8 md:px-10 py-4 sm:py-5 flex items-end justify-between z-30 shrink-0">
          {/* Left: Vertically aligned social links */}
          <div className="flex flex-col gap-3 sm:gap-3.5 text-[#111111]">
            <a
              href="https://github.com/tanmaychoudharyrbt-rgb"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:scale-115 transition-transform"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/tanmay-choudhary-0a72963ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:scale-115 transition-transform"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
            </a>
            <a
              href="mailto:tanmaychoudhary.rbt@gmail.com"
              className="p-1 hover:scale-115 transition-transform"
              aria-label="Email Tanmay Choudhary"
              title="Email Tanmay"
            >
              <Mail className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2]" />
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
            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-extrabold tracking-tight text-[#111111] leading-none uppercase">
              Computer Science Student
            </p>
            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-extrabold tracking-tight text-[#111111] leading-none uppercase mt-1 sm:mt-1.5">
              Developer & Problem Solver
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
