import React from 'react';
import { peopleCards } from '../data/index.js';

/**
 * PeopleTogether Component
 *
 * Displays 3 portrait story cards with theme support, staggered scroll reveals,
 * glossy sheen sweep, bottom accent bar, and image zoom hover transitions.
 */
const PeopleTogether = () => {
  return (
    <section className="bg-white dark:bg-[#070b14] py-16 lg:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold max-w-2xl text-[#121212] dark:text-white leading-tight transition-colors duration-300"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          More Than Miles —<br />We Bring People Together
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {peopleCards?.map((card, index) => {
            const aosDelay = 160 + index * 120;
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={aosDelay}
              >
                <div className="people-card gb-card gb-card-sheen gb-card-accent-bar relative rounded-2xl overflow-hidden aspect-[3/4] border border-gray-100 dark:border-slate-800 group cursor-pointer">
                  {/* Top & Bottom Adaptive Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/40 group-hover:to-black/70 z-10 pointer-events-none transition-all duration-500" />

                  <h3 className="absolute top-0 left-0 p-6 text-white text-xl sm:text-2xl font-bold z-20 transition-transform duration-300 group-hover:translate-y-0.5">
                    {card.title}
                  </h3>

                  {/* Bottom Floating Action Label on Hover */}
                  <div className="absolute bottom-5 left-6 right-6 z-20 flex items-center justify-between text-white opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                    <span className="text-sm font-semibold tracking-wide text-white/95">
                      Explore Experience
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#0e52ff] flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>

                  <img
                    src={card.image}
                    alt={card.title}
                    className="object-cover w-full h-full relative z-0 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PeopleTogether;
