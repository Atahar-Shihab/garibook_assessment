import React, { useState } from 'react';
import { rideServices } from '../data/index.js';

const featureTabContent = {
  'Garibook Business': {
    title: 'Modern Car Rentals for Business',
    desc: 'Simplify your corporate transportation, ensure on-time team mobility, and gain control with our VMS.',
    href: '/business',
    image: '/assets/images/services/busines.jpeg',
    alt: 'Garibook Business',
    isContain: false,
  },
  'Garibook Club': {
    title: 'Turn Your Car into Earnings with Garibook Club',
    desc: 'Garibook Club is more than just a community. Join a vibrant network of car enthusiasts, all fueled by the same passion: the open road and the thrill of making money doing what they love.',
    href: '/club',
    image: '/assets/images/services/garibook_club.jpg',
    alt: 'Garibook Club',
    isContain: false,
  },
  VMS: {
    title: 'Vehicle Management System - VMS',
    desc: 'Just like Garibook Business makes traveling easy for your team, our Vehicle Management System (VMS) helps you take care of your own cars. VMS is a great tool that works with Garibook Business to make sure your vehicles are used the best way possible.',
    href: '/vehicle-management-system',
    image: '/assets/images/vms/Frame_1000001473.png',
    alt: 'Vehicle Management System',
    isContain: true,
  },
};

/**
 * Services Component
 *
 * Interactive tabbed showcase for Rides, Garibook Business, Garibook Club, and VMS.
 * Features light/dark theme styling, sliding notch card hover transitions, and smooth tab switching.
 */
const Services = () => {
  const [activeServiceTab, setActiveServiceTab] = useState('Rides');
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const tabs = ['Rides', 'Garibook Business', 'Garibook Club', 'VMS'];
  const activeFeature = featureTabContent[activeServiceTab];

  return (
    <section className="bg-white dark:bg-[#070b14] py-16 lg:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading & Tabs */}
        <div className="mb-10" data-aos="fade-up" data-aos-delay="120">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#121212] dark:text-white transition-colors duration-300">
            Our Services
          </h2>

          {/* Tab Filter Pills */}
          <div className="flex flex-wrap gap-3 mt-6" data-aos="fade-up" data-aos-delay="180">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveServiceTab(tab)}
                className={`px-7 py-3 rounded-xl font-bold text-sm md:text-base transition-all duration-300 active:scale-95 ${
                  activeServiceTab === tab
                    ? 'bg-[#0e52ff] text-white shadow-[0_10px_24px_rgba(14,82,255,0.3)] scale-[1.02]'
                    : 'bg-[#eaedf2] text-[#121212] hover:bg-gray-200 dark:bg-[#111a2e] dark:text-slate-200 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Rides */}
        {activeServiceTab === 'Rides' && (
          <div key="tab-rides" className="mt-12 animate-panel-enter">
            <h3
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] dark:text-white mb-12 leading-tight transition-colors duration-300"
              data-aos="fade-up"
              data-aos-delay="140"
            >
              Every Ride <br /> One Platform
            </h3>

            {/* 4 Service Cards Grid: Reverts cleanly back to card 0 on mouse leave */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              onMouseLeave={() => setActiveCardIndex(0)}
              data-aos="fade-up"
              data-aos-delay="180"
            >
              {rideServices.map((service, index) => {
                const isActive = activeCardIndex === index;
                return (
                  <div
                    key={index}
                    onClick={() => setActiveCardIndex(index)}
                    onMouseEnter={() => setActiveCardIndex(index)}
                    className={`box-item-wrap-one ${isActive ? 'active' : ''}`}
                  >
                    {/* Vehicle illustration with sliding curved white notch */}
                    <div className="box-iwo-img">
                      <img src={service.icon} alt={service.title} className="h-16 w-auto object-contain" />
                    </div>

                    <div className="box-iwo-text mt-2 relative z-[2]">
                      <h5 className="text-xl lg:text-2xl font-bold text-[#121212] dark:text-white mb-3">
                        {service.title}
                      </h5>
                      <p className="text-gray-500 dark:text-slate-400 text-sm lg:text-base leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tabs 2, 3, 4: Feature Showcase Panels */}
        {activeFeature && (
          <div
            key={activeServiceTab}
            className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-panel-enter"
          >
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#121212] dark:text-white leading-tight transition-colors duration-300">
                {activeFeature.title}
              </h3>
              <p className="text-gray-600 dark:text-slate-300 text-base lg:text-lg mt-5 leading-relaxed transition-colors duration-300">
                {activeFeature.desc}
              </p>
              <div className="mt-8">
                <a
                  href={activeFeature.href}
                  className="group inline-flex items-center gap-3 bg-[#0e52ff] hover:bg-[#0038c4] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all duration-300 shadow hover:shadow-[0_12px_24px_rgba(14,82,255,0.35)] active:scale-95"
                >
                  <span>Learn More</span>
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

            <div className="lg:col-span-6">
              <div
                className={`group rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-800 gb-card gb-card-sheen ${
                  activeFeature.isContain ? 'bg-gray-50 dark:bg-[#111a2e] p-4' : ''
                }`}
              >
                <img
                  src={activeFeature.image}
                  alt={activeFeature.alt}
                  className={`w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                    activeFeature.isContain ? 'h-auto object-contain rounded-2xl' : 'h-80 lg:h-96 object-cover'
                  }`}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
