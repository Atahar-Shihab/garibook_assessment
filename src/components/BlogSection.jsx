import React from 'react';
import { blogsData } from '../data/index.js';

/**
 * BlogSection Component
 *
 * Displays 3 travel story cards with theme support, staggered scroll reveals,
 * floating category pill badge, glossy sweep, and animated bottom accent bar.
 */
const BlogSection = () => {
  return (
    <section className="bg-white dark:bg-[#070b14] py-16 lg:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header Row */}
        <div
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] dark:text-white transition-colors duration-300">
              Beyond Destinations
            </h2>
            <p className="text-gray-500 dark:text-slate-400 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed transition-colors duration-300">
              Discover travel hacks, guides, and inspirations for your next intercity trip with Garibook.
            </p>
          </div>

          <a
            href="/blogs"
            className="group text-[#0e52ff] dark:text-[#60a5fa] hover:text-[#0038c4] dark:hover:text-[#93c5fd] font-bold text-base sm:text-lg inline-flex items-center gap-2 transition shrink-0"
          >
            <span>Show All Blogs</span>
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

        {/* 3 Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogsData.map((blog, index) => {
            const aosDelay = (index + 1) * 140;
            return (
              <div
                key={blog.id}
                data-aos="fade-up"
                data-aos-delay={aosDelay}
                className="flex"
              >
                <div className="blog-card group gb-card gb-card-sheen gb-card-accent-bar w-full rounded-2xl border border-gray-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-[#3b82f6]/50 bg-white dark:bg-[#111a2e] flex flex-col cursor-pointer">
                  {/* Blog Featured Thumbnail Image */}
                  <div className="relative h-56 w-full overflow-hidden bg-gray-100 dark:bg-slate-900">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Category Pill */}
                    <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-[#070b14]/85 text-[#0e52ff] dark:text-[#60a5fa] backdrop-blur-sm shadow-sm">
                      {blog.category}
                    </span>
                  </div>

                  {/* Blog Text Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <span className="text-xs text-gray-400 dark:text-slate-400 font-medium">
                        {blog.date}
                      </span>

                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2.5 line-clamp-2 leading-snug group-hover:text-[#0e52ff] dark:group-hover:text-[#60a5fa] transition-colors duration-300">
                        {blog.title}
                      </h3>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#0e52ff] dark:text-[#60a5fa]">
                      <span>Read Story</span>
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
