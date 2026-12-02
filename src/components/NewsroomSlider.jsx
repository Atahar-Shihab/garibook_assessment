import React, { useState, useEffect } from 'react';
import { newsroomData } from '../data/index.js';

/**
 * NewsroomSlider Component
 *
 * Infinite looping slider showcasing press coverage with light/dark theme styling,
 * card hover lift + sheen + expanding gradient accent bar, and crisp dark-mode brand badges.
 */
const NewsroomSlider = () => {
  const total = newsroomData.length;
  const extendedData = [...newsroomData, ...newsroomData, ...newsroomData];

  const [currentIndex, setCurrentIndex] = useState(total);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [activeBtn, setActiveBtn] = useState('next');
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTransitionEnd = () => {
    if (currentIndex >= total * 2) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - total);
    } else if (currentIndex < total) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + total);
    }
  };

  useEffect(() => {
    if (!isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const handleNext = () => {
    setActiveBtn('next');
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    setActiveBtn('prev');
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const slideWidthPercent = 100 / cardsPerView;
  const translateX = -(currentIndex * slideWidthPercent);

  return (
    <section className="bg-white dark:bg-[#070b14] py-16 lg:py-24 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Row with Title & Arrow Buttons */}
        <div className="flex justify-between items-end mb-10 gap-4" data-aos="fade-up" data-aos-delay="120">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] dark:text-white max-w-xl leading-tight transition-colors duration-300">
            We Featured by Top news <br className="hidden sm:inline" /> Platforms
          </h2>

          {/* Navigation Arrows */}
          <div className="flex gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-95 shadow-sm ${
                activeBtn === 'prev'
                  ? 'bg-[#121212] dark:bg-[#0e52ff] text-white border-[#121212] dark:border-[#0e52ff] shadow-md'
                  : 'bg-white dark:bg-[#111a2e] text-gray-800 dark:text-slate-200 border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Previous News"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-95 shadow-sm ${
                activeBtn === 'next'
                  ? 'bg-[#121212] dark:bg-[#0e52ff] text-white border-[#121212] dark:border-[#0e52ff] shadow-md'
                  : 'bg-white dark:bg-[#111a2e] text-gray-800 dark:text-slate-200 border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Next News"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ─── Looping Slider Container (Vertical padding prevents clipping of lifted card shadows) ─── */}
        <div className="overflow-hidden -mx-3 py-5 -my-5" data-aos="fade-up" data-aos-delay="180">
          <div
            className="flex"
            style={{
              transform: `translateX(${translateX}%)`,
              transition: isTransitioning ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedData.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                style={{
                  flex: `0 0 ${slideWidthPercent}%`,
                  maxWidth: `${slideWidthPercent}%`,
                  padding: '0 12px',
                  boxSizing: 'border-box',
                }}
                className="shrink-0 flex flex-col"
              >
                <div className="group gb-card gb-card-sheen gb-card-accent-bar h-full rounded-2xl border border-gray-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-[#3b82f6]/50 bg-white dark:bg-[#111a2e] flex flex-col">
                  {/* News Article Cover Image */}
                  <div className="h-52 w-full overflow-hidden bg-gray-100 dark:bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Article Details */}
                  <div className="p-5 flex flex-col flex-grow justify-between">
                    <div>
                      <span className="text-xs text-gray-400 dark:text-slate-400 font-medium">
                        {item.date}
                      </span>

                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mt-2 line-clamp-2 leading-snug min-h-[50px] group-hover:text-[#0e52ff] dark:group-hover:text-[#60a5fa] transition-colors duration-300">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-gray-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed min-h-[38px]">
                        {item.desc}
                      </p>
                    </div>

                    {/* Brand Logo & Read Article Link */}
                    <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      {item.brandImage ? (
                        <div className="dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-lg transition-colors duration-300">
                          <img
                            src={item.brandImage}
                            alt="News Brand"
                            className="h-6 sm:h-7 max-w-[115px] object-contain object-left"
                          />
                        </div>
                      ) : (
                        <div />
                      )}

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link text-[#0e52ff] dark:text-[#60a5fa] hover:text-[#0038c4] dark:hover:text-[#93c5fd] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition shrink-0"
                      >
                        <span>Read Article</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsroomSlider;
