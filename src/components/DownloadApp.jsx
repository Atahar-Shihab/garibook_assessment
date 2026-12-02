import React from 'react';
import { APP_DOWNLOAD_LINK } from '../data/index.js';

/**
 * DownloadApp Component
 *
 * Floating mobile showcase banner with royal-blue/sapphire gradient,
 * smooth card elevation on hover, and subtle floating mockup animation.
 */
const DownloadApp = () => {
  return (
    <section className="bg-white dark:bg-[#070b14] pt-24 pb-20 lg:pt-32 lg:pb-24 overflow-visible transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div data-aos="fade-up" data-aos-delay="140">
          <div className="group rounded-3xl relative overflow-visible flex flex-col md:flex-row min-h-[380px] shadow-xl dark:shadow-[0_24px_65px_rgba(14,82,255,0.28)] border border-transparent dark:border-[#3b82f6]/30 bg-gradient-to-l from-[#0e53ff] to-[#0038c4] dark:from-[#0f38a8] dark:to-[#061c5e] transition-all duration-500 hover:-translate-y-1">
            {/* Left Text & CTA Button */}
            <div className="p-8 sm:p-12 lg:p-16 md:w-3/5 w-full flex flex-col justify-center relative z-10">
              <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                Download <br /> Garibook Mobile App
              </h2>
              <p className="text-white/90 mt-4 text-base sm:text-lg font-medium max-w-md">
                Download our Customer, Smart Driver and Enterprise App
              </p>

              <div className="mt-8">
                <a
                  href={APP_DOWNLOAD_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-3 bg-[#fdd300] hover:bg-[#ffdf38] text-[#121212] font-bold text-base px-8 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-[0_12px_28px_rgba(253,211,0,0.35)] hover:scale-[1.02] active:scale-95"
                >
                  <span>Download App</span>
                  <svg
                    className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Floating Smartphone Mockup */}
            <div
              className="hidden md:block absolute right-4 lg:right-12 -top-12 lg:-top-16 bottom-0 w-2/5 pointer-events-none z-20"
              data-aos="flip-right"
              data-aos-delay="260"
            >
              <div className="relative w-full h-full flex justify-end items-end">
                <img
                  src="/assets/images/app-screen/app-with-logo.png"
                  alt="Garibook App on Mobile"
                  className="max-w-xs lg:max-w-md h-auto object-contain drop-shadow-2xl animate-subtle-float"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
