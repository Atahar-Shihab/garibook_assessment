import React from 'react';
import { APP_DOWNLOAD_LINK } from '../data/index.js';

/**
 * BookingArrival Component
 *
 * 5-card bento grid showcasing seamless Garibook ride experience with directional
 * scroll reveals, hover card lift, glossy sweep, and floating bento captions.
 */
const BookingArrival = () => {
  const bentoCards = [
    {
      span: 'md:col-span-7',
      height: 'h-72 lg:h-80',
      aos: 'fade-right',
      delay: '150',
      image: '/assets/images/services/explore.jpeg',
      alt: 'Explore Ride Services',
      caption: 'All-In-One Mobility',
    },
    {
      span: 'md:col-span-5',
      height: 'h-72 lg:h-80',
      aos: 'flip-right',
      delay: '250',
      image: '/assets/images/services/freedom.jpg',
      alt: 'Freedom',
      caption: 'Ride on Your Terms',
    },
    {
      span: 'md:col-span-4',
      height: 'h-64 lg:h-72',
      aos: 'fade-up',
      delay: '150',
      image: '/assets/images/services/safe_travel.svg',
      alt: 'Safe Travel',
      caption: 'Verified Safety',
    },
    {
      span: 'md:col-span-4',
      height: 'h-64 lg:h-72',
      aos: 'fade-up',
      delay: '250',
      image: '/assets/images/services/prefarred_car.jpg',
      alt: 'Choose Preferred Car',
      caption: 'Choose Your Car',
    },
    {
      span: 'md:col-span-4',
      height: 'h-64 lg:h-72',
      aos: 'fade-up',
      delay: '350',
      image: '/assets/images/services/smooth.jpg',
      alt: 'Smooth Experience',
      caption: 'Doorstep Arrival',
    },
  ];

  return (
    <section className="bg-[#060913] dark:bg-[#0b1222] border-y border-transparent dark:border-slate-800/70 py-20 lg:py-28 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <h2
            className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-xl leading-tight"
            data-aos="fade-right"
            data-aos-delay="120"
          >
            From Booking to Arrival It’s All in Your Hands
          </h2>
          <div data-aos="fade-left" data-aos-delay="180">
            <a
              href={APP_DOWNLOAD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#0e52ff] hover:bg-[#0038c4] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all duration-300 shadow hover:shadow-[0_12px_28px_rgba(14,82,255,0.4)] active:scale-95"
            >
              <span>Download App</span>
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* 5-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {bentoCards.map((card, index) => (
            <div
              key={index}
              className={card.span}
              data-aos={card.aos}
              data-aos-delay={card.delay}
            >
              <div
                className={`ba-image group relative rounded-2xl overflow-hidden ${card.height} shadow-lg bg-gray-900 dark:bg-[#111a2e] border border-white/10 hover:border-[#3b82f6]/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(14,82,255,0.28)] gb-card-sheen`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Hover Bottom Scrim + Badge */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end p-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="w-2 h-2 rounded-full bg-[#fdd300]" />
                    {card.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingArrival;
