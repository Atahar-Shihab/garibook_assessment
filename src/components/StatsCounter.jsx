import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statsData } from '../data/index.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * StatsCounter Component
 *
 * Features GSAP ScrollTrigger counter animation, theme-adaptive royal blue/sapphire gradient,
 * subtle hover-elevated stat tiles, infinite scrolling skyline, and animated sedan GIF.
 */
const StatsCounter = () => {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      statsData.forEach((stat, index) => {
        const el = numberRefs.current[index];
        if (el) {
          const target = stat.value;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
            onUpdate: () => {
              const val = Math.floor(obj.val);
              el.innerText = val >= 1000 ? val.toLocaleString() : val.toString();
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative overflow-hidden pt-44 lg:pt-52 pb-36 lg:pb-44 bg-gradient-to-l from-[#0e53ff] to-[#0038c4] dark:from-[#0b2a7d] dark:via-[#071a52] dark:to-[#040e30] transition-colors duration-500"
    >
      {/* Subtle Ambient Light Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-10 w-80 h-80 rounded-full bg-white/[0.06] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 relative z-20">
        <h2
          className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight"
          data-aos="fade-up"
        >
          From Everyday Rides to Meaningful Journeys
        </h2>

        {/* 4 Stats horizontal cards with staggered zoom-in reveals and tactile hover lift */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 mt-16 lg:mt-24">
          {statsData.map((stat, index) => {
            const aosDelay = (index + 1) * 160;
            return (
              <div
                key={index}
                data-aos="zoom-in"
                data-aos-delay={aosDelay}
              >
                <div className="flex flex-col p-5 rounded-2xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.11] hover:border-white/25 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-xl">
                  <div className="flex items-baseline">
                    <span
                      ref={(el) => (numberRefs.current[index] = el)}
                      className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
                    >
                      0
                    </span>
                    <span className="text-[#fdd300] text-3xl sm:text-4xl lg:text-5xl font-extrabold ml-1">
                      +
                    </span>
                  </div>
                  <span className="text-white/90 text-sm sm:text-base font-semibold mt-2">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated City Skyline Background */}
      <div
        className="absolute bottom-0 left-0 w-[400%] h-[78px] pointer-events-none z-10 dark:opacity-85"
        style={{
          backgroundImage: 'url(/assets/images/frame_1.png)',
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          animation: 'moveCity 30s linear infinite',
        }}
      />

      {/* Animated Sedan GIF Driving on Road */}
      <div className="absolute left-6 md:left-14 bottom-[-10px] z-20 w-[180px] md:w-[234px] h-[85px] md:h-[109px] pointer-events-none">
        <img
          src="/assets/images/Sedan_GiF.gif"
          alt="Driving Car"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
};

export default StatsCounter;
