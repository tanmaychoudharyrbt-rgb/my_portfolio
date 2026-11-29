import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen w-full flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 bg-[#E7E7E5] relative select-none"
    >
      {/* Exact Mockup Frame Container */}
      <div className="w-full max-w-[1320px] relative flex flex-col items-center justify-center">
        {/* Aspect Ratio Container matching 1024x768 */}
        <div className="relative w-full aspect-[1024/768] rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden shadow-2xl">
          {/* Exact Mockup Image */}
          <img
            src="/images/tanmay-hero-exact.jpg"
            alt="Tanmay Choudhary — Web Developer & Designer"
            className="w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Interactive Clickable Overlays (Precisely Mapped to Pixel Coordinates) */}

          {/* 1. Top Nav: About */}
          <a
            href="#about"
            className="absolute z-20 cursor-pointer rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors"
            style={{
              left: '38.2%',
              top: '12.8%',
              width: '8%',
              height: '5%',
            }}
            aria-label="Navigate to About Section"
            title="About Tanmay"
          />

          {/* 2. Top Nav: Projects */}
          <a
            href="#projects"
            className="absolute z-20 cursor-pointer rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors"
            style={{
              left: '62.2%',
              top: '12.8%',
              width: '8.5%',
              height: '5%',
            }}
            aria-label="Navigate to Projects Section"
            title="Featured Projects"
          />

          {/* 3. Top Nav: Contact */}
          <a
            href="#contact"
            className="absolute z-20 cursor-pointer rounded-lg hover:bg-black/5 active:bg-black/10 transition-colors"
            style={{
              left: '86.2%',
              top: '12.8%',
              width: '8%',
              height: '5%',
            }}
            aria-label="Navigate to Contact Section"
            title="Contact Tanmay"
          />

          {/* 4. Top Nav: Identity © Tanmay Choudhary */}
          <a
            href="#hero"
            className="absolute z-20 cursor-pointer rounded-lg hover:bg-black/5 transition-colors"
            style={{
              left: '6%',
              top: '12.8%',
              width: '18%',
              height: '5%',
            }}
            aria-label="Tanmay Choudhary Home"
            title="Tanmay Choudhary"
          />

          {/* 5. Bottom-Left Social Icon 1: GitHub */}
          <a
            href="https://github.com/tanmaychoudharyrbt-rgb"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute z-20 cursor-pointer rounded-md hover:scale-125 hover:bg-black/10 transition-all"
            style={{
              left: '6.8%',
              top: '67.0%',
              width: '3.4%',
              height: '4.4%',
            }}
            aria-label="Tanmay Choudhary GitHub Profile"
            title="GitHub (@tanmaychoudharyrbt-rgb)"
          />

          {/* 6. Bottom-Left Social Icon 2: LinkedIn */}
          <a
            href="https://www.linkedin.com/in/tanmay-choudhary-0a72963ba/"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute z-20 cursor-pointer rounded-md hover:scale-125 hover:bg-black/10 transition-all"
            style={{
              left: '6.8%',
              top: '71.1%',
              width: '3.4%',
              height: '4.4%',
            }}
            aria-label="Tanmay Choudhary LinkedIn Profile"
            title="LinkedIn Profile"
          />

          {/* 7. Bottom-Left Social Icon 3: Instagram / Email */}
          <a
            href="mailto:tanmaychoudhary.rbt@gmail.com"
            className="absolute z-20 cursor-pointer rounded-md hover:scale-125 hover:bg-black/10 transition-all"
            style={{
              left: '6.8%',
              top: '75.2%',
              width: '3.4%',
              height: '4.4%',
            }}
            aria-label="Send Email to Tanmay Choudhary"
            title="Email: tanmaychoudhary.rbt@gmail.com"
          />

          {/* 8. Bottom-Left Social Icon 4: X (Twitter) / Contact */}
          <a
            href="#contact"
            className="absolute z-20 cursor-pointer rounded-md hover:scale-125 hover:bg-black/10 transition-all"
            style={{
              left: '6.8%',
              top: '79.2%',
              width: '3.4%',
              height: '4.4%',
            }}
            aria-label="Get in Touch"
            title="Connect / Get in Touch"
          />

          {/* 9. Bottom-Right Professional Title: Web Developer & Designer */}
          <a
            href="#about"
            className="absolute z-20 cursor-pointer rounded-lg hover:bg-black/5 transition-colors"
            style={{
              right: '6%',
              bottom: '12%',
              width: '22%',
              height: '10%',
            }}
            aria-label="Read About Web Developer & Designer"
            title="About Tanmay Choudhary"
          />
        </div>

        {/* Scroll Indicator Below Frame */}
        <div className="mt-4 hidden md:flex items-center gap-2 font-mono text-xs text-neutral-500 uppercase tracking-widest">
          <span>Scroll to explore portfolio</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
