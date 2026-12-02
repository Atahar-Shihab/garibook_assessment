import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { heroTypingWords, APP_DOWNLOAD_LINK } from '../data/index.js';

/**
 * Hero Component
 *
 * Features theme-aware ambient backdrop gradients, GSAP entrance timeline,
 * dynamic typewriter cycling, and an interactive primary CTA.
 */
const Hero = ({ startAnimation = true }) => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    if (!startAnimation) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.16, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [startAnimation]);

  const [wordIdx, setWordIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = heroTypingWords[wordIdx] || '';

  useEffect(() => {
    let speed = isDeleting ? 30 : 70;

    if (!isDeleting && charCount === currentPhrase.length) {
      speed = 2200;
    } else if (isDeleting && charCount === 0) {
      speed = 400;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setWordIdx((prev) => (prev + 1) % heroTypingWords.length);
      } else {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, currentPhrase, wordIdx]);

  const visibleText = currentPhrase.substring(0, charCount);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-white dark:bg-[#070b14] pt-10 pb-32 lg:pt-14 lg:pb-44 transition-colors duration-300"
    >
      {/* Subtle Theme-Aware Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0e52ff]/[0.05] dark:bg-[#0e52ff]/[0.16] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-[#fdd300]/[0.08] dark:bg-[#fdd300]/[0.06] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Dynamic Animated Typing Headline */}
          <div ref={headlineRef} className="lg:col-span-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-[#121212] dark:text-white tracking-tight leading-[1.12] min-h-[140px] lg:min-h-[160px] transition-colors duration-300">
              <span>{visibleText}</span>
              <span className="inline-block w-1.5 h-[0.9em] bg-[#0e52ff] dark:bg-[#3b82f6] ml-1.5 align-middle animate-pulse" />
            </h1>
          </div>

          {/* Right Column: Subtitle + Download App Button */}
          <div ref={ctaRef} className="lg:col-span-6 lg:pl-10">
            <p className="text-[#6b7280] dark:text-slate-400 text-lg sm:text-xl lg:text-[22px] font-medium leading-relaxed max-w-xl transition-colors duration-300">
              Choose your city, pick your car and enjoy the journey with Garibook’s best drivers.
            </p>

            <div className="mt-8">
              <a
                href={APP_DOWNLOAD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#fdd300] hover:bg-[#ffdf38] text-[#121212] font-bold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-[0_14px_28px_rgba(253,211,0,0.35)] active:scale-95"
              >
                <span>Download App</span>
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
