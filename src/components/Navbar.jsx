import React, { useState, useEffect } from 'react';
import { navLinks } from '../data/index.js';
import { useTheme } from '../context/ThemeContext.jsx';

const ThemeIcon = ({ isDark, className = 'w-5 h-5' }) =>
  isDark ? (
    <svg
      className={`${className} text-amber-300 transition-transform duration-500 rotate-0`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  ) : (
    <svg
      className={`${className} text-slate-700 transition-transform duration-500 rotate-0`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );

/**
 * Navbar Component
 *
 * Handles desktop navigation, theme switcher (Light/Dark), language toggle,
 * sticky glassmorphic scroll header, and slide-in mobile drawer.
 */
const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'English' ? 'বাংলা' : 'English'));
  };

  return (
    <>
      {/* ─── Main Navbar (Sticky Glassmorphism on Scroll) ─── */}
      <header
        className={`w-full transition-colors duration-300 ${
          isSticky
            ? 'fixed top-0 left-0 bg-white/95 dark:bg-[#070b14]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(15,38,71,0.08)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.45)] border-b border-gray-100 dark:border-slate-800/80 z-50 animate-slide-down py-3'
            : 'relative bg-white dark:bg-[#070b14] z-40 pt-3.5 pb-3.5 md:pt-4 md:pb-4 border-b border-transparent dark:border-slate-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-4">
          {/* Garibook Brand Logo (Light vs Dark SVG variant) */}
          <a href="/" className="flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.02]">
            <img
              src={isDark ? '/assets/images/Garibook_Logo.svg' : '/assets/images/gaibook-logo.svg'}
              alt="Garibook Logo"
              className="h-9 md:h-11 object-contain"
            />
          </a>

          {/* Desktop Navigation Links + Theme & Language Controls + Login */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            <nav className="flex items-center gap-5 xl:gap-7">
              {navLinks?.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="nav-theme-link font-semibold text-[14px] xl:text-[15px] cursor-pointer text-[#121212] dark:text-slate-100 whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 pl-1">
              {/* Theme Switcher Pill */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-10 h-10 rounded-xl border border-gray-200 dark:border-slate-700/80 bg-gray-50 hover:bg-gray-100 dark:bg-[#111a2e] dark:hover:bg-slate-800 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow active:scale-95"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
              >
                <ThemeIcon isDark={isDark} className="w-[18px] h-[18px]" />
              </button>

              {/* Language Toggle Button */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="bg-[#f0f4ff] hover:bg-[#0e52ff] text-[#0e52ff] hover:text-white dark:bg-[#111a2e] dark:hover:bg-[#0e52ff] dark:text-slate-200 dark:hover:text-white border border-blue-100 dark:border-slate-700/80 font-medium text-[13px] px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-300 shadow-sm active:scale-95"
                aria-label="Toggle Language"
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 640 512"
                >
                  <path d="M0 128C0 92.7 28.7 64 64 64l192 0 48 0 16 0 256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64l-256 0-16 0-48 0L64 448c-35.3 0-64-28.7-64-64L0 128zm320 0l0 256 256 0 0-256-256 0zM178.3 175.9c-3.2-7.2-10.4-11.9-18.3-11.9s-15.1 4.7-18.3 11.9l-64 144c-4.5 10.1 .1 21.9 10.2 26.4s21.9-.1 26.4-10.2l8.9-20.1 73.6 0 8.9 20.1c4.5 10.1 16.3 14.6 26.4 10.2s14.6-16.3 10.2-26.4l-64-144zM160 233.2L179 276l-38 0 19-42.8zM448 164c11 0 20 9 20 20l0 4 44 0 16 0c11 0 20 9 20 20s-9 20-20 20l-2 0-1.6 4.5c-8.9 24.4-22.4 46.6-39.6 65.4c.9 .6 1.8 1.1 2.7 1.6l18.9 11.3c9.5 5.7 12.5 18 6.9 27.4s-18 12.5-27.4 6.9l-18.9-11.3c-4.5-2.7-8.8-5.5-13.1-8.5c-10.6 7.5-21.9 14-34 19.4l-3.6 1.6c-10.1 4.5-21.9-.1-26.4-10.2s.1-21.9 10.2-26.4l3.6-1.6c6.4-2.9 12.6-6.1 18.5-9.8l-12.2-12.2c-7.8-7.8-7.8-20.5 0-28.3s20.5-7.8 28.3 0l14.6 14.6 .5 .5c12.4-13.1 22.5-28.3 29.8-45L448 228l-72 0c-11 0-20-9-20-20s9-20 20-20l52 0 0-4c0-11 9-20 20-20z" />
                </svg>
                <span>{language}</span>
              </button>

              {/* Login Button */}
              <a
                href="/login"
                className="bg-[#0e52ff] hover:bg-[#0038c4] text-white font-semibold text-[14px] xl:text-[15px] px-6 py-2 rounded-xl transition-all duration-300 shadow-sm hover:shadow-[0_8px_20px_rgba(14,82,255,0.3)] active:scale-95"
              >
                login
              </a>
            </div>
          </div>

          {/* Mobile Right Controls: Theme Toggle + Login + Hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-[#111a2e] flex items-center justify-center transition-all active:scale-95"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <ThemeIcon isDark={isDark} className="w-4 h-4" />
            </button>
            <a
              href="/login"
              className="bg-[#0e52ff] hover:bg-[#0038c4] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition"
            >
              login
            </a>
            <button
              type="button"
              className="p-1.5 text-gray-800 dark:text-slate-100 focus:outline-none"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Mobile Menu"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ─── Mobile Offcanvas Drawer ─── */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setDrawerOpen(false)}
      >
        <div
          className={`fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-gradient-to-br from-[#0e52ff] to-[#0033b8] dark:from-[#0a1e5e] dark:to-[#040d29] text-white shadow-2xl transition-transform duration-300 transform flex flex-col overflow-hidden ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Header inside Drawer */}
          <div className="flex justify-between items-center px-6 pt-6 pb-2 z-10">
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg text-white font-medium text-[15px] transition"
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 640 512"
                >
                  <path d="M0 128C0 92.7 28.7 64 64 64l192 0 48 0 16 0 256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64l-256 0-16 0-48 0L64 448c-35.3 0-64-28.7-64-64L0 128zm320 0l0 256 256 0 0-256-256 0zM178.3 175.9c-3.2-7.2-10.4-11.9-18.3-11.9s-15.1 4.7-18.3 11.9l-64 144c-4.5 10.1 .1 21.9 10.2 26.4s21.9-.1 26.4-10.2l8.9-20.1 73.6 0 8.9 20.1c4.5 10.1 16.3 14.6 26.4 10.2s14.6-16.3 10.2-26.4l-64-144zM160 233.2L179 276l-38 0 19-42.8zM448 164c11 0 20 9 20 20l0 4 44 0 16 0c11 0 20 9 20 20s-9 20-20 20l-2 0-1.6 4.5c-8.9 24.4-22.4 46.6-39.6 65.4c.9 .6 1.8 1.1 2.7 1.6l18.9 11.3c9.5 5.7 12.5 18 6.9 27.4s-18 12.5-27.4 6.9l-18.9-11.3c-4.5-2.7-8.8-5.5-13.1-8.5c-10.6 7.5-21.9 14-34 19.4l-3.6 1.6c-10.1 4.5-21.9-.1-26.4-10.2s.1-21.9 10.2-26.4l3.6-1.6c6.4-2.9 12.6-6.1 18.5-9.8l-12.2-12.2c-7.8-7.8-7.8-20.5 0-28.3s20.5-7.8 28.3 0l14.6 14.6 .5 .5c12.4-13.1 22.5-28.3 29.8-45L448 228l-72 0c-11 0-20-9-20-20s9-20 20-20l52 0 0-4c0-11 9-20 20-20z" />
                </svg>
                <span>{language}</span>
              </button>

              {/* Drawer Theme Switcher */}
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg text-white font-medium text-sm transition"
                aria-label="Toggle Theme"
              >
                <span>{isDark ? 'Light' : 'Dark'}</span>
              </button>
            </div>

            {/* Close (X) Button */}
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="p-1 text-white hover:opacity-80 transition focus:outline-none"
              aria-label="Close Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex flex-col items-center justify-center space-y-6 pt-12 z-10">
            {navLinks?.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-white text-[19px] sm:text-[20px] font-medium tracking-tight hover:opacity-80 transition text-center"
                onClick={() => setDrawerOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Bottom Illustration Vector */}
          <div className="absolute -bottom-4 -right-4 pointer-events-none select-none">
            <img
              src="/assets/images/logo-vector.png"
              alt="Garibook Road Illustration"
              className="w-[280px] sm:w-[320px] object-contain opacity-95"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
