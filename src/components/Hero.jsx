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
        className="w-full max-w-[1440px] h-[92vh] min-h-[640px] max-h-[960px] bg-[#F4F4F2] border-[2.5px] sm:border-[3.5px] border-[#111111] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] hero-frame relative flex flex-col justify-between overflow-hidden shadow-2xl"
      >
        {/* Top Minimal Navigation Bar */}
        <header className="w-full px-5 sm:px-8 md:px-10 py-5 sm:py-6 flex items-center justify-between z-20">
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

        {/* Central Hero Body with Layered Composition */}
        <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">
          {/* Background Typography Layer (Behind Portrait) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-full px-4 sm:px-6 text-center select-none">
              <h1 className="text-5xl xs:text-6xl sm:text-[12vw] md:text-[11.5vw] lg:text-[10vw] font-black tracking-[-0.05em] leading-[0.88] text-[#111111] uppercase sm:whitespace-nowrap">
                <span className="block sm:inline">Tanmay</span>{' '}
                <span className="block sm:inline">Choudhary</span>
              </h1>
            </div>
          </div>

          {/* Central Portrait Container */}
          <div className="relative z-10 h-[80%] sm:h-[88%] md:h-[92%] max-h-[680px] aspect-[3/4] flex items-end justify-center pointer-events-none">
            {!imgError ? (
              <img
                src="/images/tanmay-portrait-editorial.jpg"
                alt="Tanmay Choudhary Portrait"
                onError={() => setImgError(true)}
                className="h-full w-auto object-contain object-bottom filter grayscale contrast-125 brightness-95 drop-shadow-2xl"
              />
            ) : (
              /* Fallback Placeholder as requested by user */
              <div className="h-full w-full bg-neutral-200 border-2 border-dashed border-neutral-400 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-neutral-600">
                <p className="font-mono text-sm uppercase tracking-wider font-bold">Portrait Placeholder</p>
                <p className="text-xs mt-2">Place image at: public/images/tanmay-portrait-editorial.jpg</p>
              </div>
            )}
          </div>

          {/* Foreground Difference Blend Typography Layer (Layered Over Portrait) */}
          {/* This creates the exact graphic inversion seen in the reference screenshot over the subject */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 mix-blend-difference">
            <div className="w-full px-4 sm:px-6 text-center select-none">
              <h1 className="text-5xl xs:text-6xl sm:text-[12vw] md:text-[11.5vw] lg:text-[10vw] font-black tracking-[-0.05em] leading-[0.88] text-white uppercase sm:whitespace-nowrap opacity-90 sm:opacity-95">
                <span className="block sm:inline">Tanmay</span>{' '}
                <span className="block sm:inline">Choudhary</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Bottom Hero Bar: Social Icons Left, Professional Title Right */}
        <footer className="w-full px-5 sm:px-8 md:px-10 py-5 sm:py-7 flex items-end justify-between z-20">
          {/* Left: Vertically aligned social links */}
          <div className="flex flex-col gap-3.5 sm:gap-4 text-[#111111]">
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
            <p className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#111111] leading-none uppercase">
              Computer Science Student
            </p>
            <p className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#111111] leading-none uppercase mt-1 sm:mt-1.5">
              Developer & Problem Solver
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
