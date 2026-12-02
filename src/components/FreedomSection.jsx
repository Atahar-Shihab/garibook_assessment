import React from 'react';
import { freedomFeatures } from '../data/index.js';

/**
 * FreedomSection Component
 *
 * High-contrast showcase presenting Garibook's core pillars with glassmorphic
 * interactive feature cards, zoom-in panorama reveal, and hover glow transitions.
 */
const FreedomSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#060913] dark:bg-[#0b1222] border-y border-transparent dark:border-slate-800/70 py-20 lg:py-28 transition-colors duration-300">
      {/* Subtle Radial Spotlight Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[540px] h-[260px] bg-[#0e52ff]/15 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Centered Section Heading */}
        <div className="text-center mb-12" data-aos="fade-up" data-aos-delay="120">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Freedom in Every Journey
          </h2>
        </div>

        {/* Large Panorama Image with zoom-in scroll reveal & glossy sheen hover */}
        <div
          className="group w-full overflow-hidden rounded-3xl shadow-2xl border border-white/10 hover:border-[#3b82f6]/50 transition-all duration-500 gb-card-sheen"
          data-aos="zoom-in"
          data-aos-delay="160"
        >
          <img
            src="/assets/images/banner/garibook_freedom.webp"
            alt="Freedom in Every Journey"
            className="w-full object-cover max-h-[520px] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* 3 Glassmorphic Feature Cards with staggered fade-up and tactile hover lift */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {freedomFeatures?.map((feature, index) => {
            const aosDelay = (index + 1) * 150;
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={aosDelay}
              >
                <div className="freedom-card group h-full flex flex-col items-center text-center p-7 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-[#3b82f6]/55 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 shadow-lg hover:shadow-[0_22px_45px_rgba(14,82,255,0.22)]">
                  <div className="w-16 h-16 rounded-full bg-white/10 group-hover:bg-[#0e52ff]/25 border border-white/10 group-hover:border-[#3b82f6]/40 flex items-center justify-center p-3 mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <img src={feature.icon} alt={feature.title} className="h-10 w-10 object-contain" />
                  </div>
                  <h4 className="text-white font-bold text-xl lg:text-2xl mt-2 group-hover:text-[#fdd300] transition-colors duration-300">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 text-sm lg:text-base mt-2.5 max-w-xs leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FreedomSection;
