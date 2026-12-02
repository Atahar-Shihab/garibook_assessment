import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

/**
 * WelcomeModal Component
 *
 * Full-screen blurred preloader & educational disclaimer modal shown on initial page open.
 * Clearly communicates that the project is an educational practice recreation inspired by Garibook,
 * displays a smooth animated loading bar (0% -> 100%), and allows instant skip or auto-entry.
 */
const WelcomeModal = ({ onComplete }) => {
  const { isDark } = useTheme();
  const [progress, setProgress] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const closedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const handleClose = () => {
    if (closedRef.current) return;
    closedRef.current = true;
    setIsClosing(true);
    setTimeout(() => {
      onCompleteRef.current?.();
    }, 450);
  };

  // Lock page scroll while modal is open and support Escape key dismiss
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Smooth progress counter (reaches 100% in ~3.6s, pauses cleanly while user hovers card to read)
  useEffect(() => {
    if (isClosing || isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Slightly faster at start, steady through middle, smooth finish
        const step = prev < 40 ? 2.5 : prev < 85 ? 1.8 : 2.2;
        return Math.min(100, Number((prev + step).toFixed(1)));
      });
    }, 60);

    return () => clearInterval(interval);
  }, [isClosing, isPaused]);

  // Auto-open site shortly after progress reaches 100%
  useEffect(() => {
    if (progress >= 100 && !isClosing && !isPaused) {
      const timer = setTimeout(() => {
        handleClose();
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [progress, isClosing, isPaused]);

  const roundedProgress = Math.round(progress);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      className={`fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 transition-all duration-500 ${
        isClosing
          ? 'opacity-0 pointer-events-none backdrop-blur-none'
          : 'opacity-100 backdrop-blur-md'
      } ${
        isDark
          ? 'bg-[#050814]/85'
          : 'bg-slate-950/60'
      }`}
    >
      {/* Ambient Radial Decorative Blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-[#0e52ff]/25 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[#fdd300]/15 blur-3xl"
      />

      {/* Modal Card */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative w-full max-w-lg rounded-3xl p-7 sm:p-9 border shadow-2xl overflow-hidden transition-all duration-500 ${
          isClosing
            ? 'scale-95 translate-y-4 opacity-0'
            : 'scale-100 translate-y-0 opacity-100 animate-popup-enter'
        } ${
          isDark
            ? 'bg-[#111a2e]/95 border-slate-700/80 text-white shadow-[0_28px_80px_rgba(0,0,0,0.75)]'
            : 'bg-white/95 border-gray-200/90 text-[#121212] shadow-[0_28px_70px_rgba(15,38,71,0.28)]'
        }`}
      >
        {/* Top Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0e52ff] via-[#3b82f6] to-[#fdd300]" />

        {/* Header Row: Brand Logo & Animated Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <img
            src={isDark ? '/assets/images/Garibook_Logo.svg' : '/assets/images/gaibook-logo.svg'}
            alt="Garibook Practice Logo"
            className="h-8 sm:h-9 object-contain"
          />

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#0e52ff]/10 dark:bg-[#0e52ff]/25 text-[#0e52ff] dark:text-[#60a5fa] border border-[#0e52ff]/20 dark:border-[#3b82f6]/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0e52ff] dark:bg-[#60a5fa] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0e52ff] dark:bg-[#60a5fa]" />
            </span>
            Educational Practice
          </span>
        </div>

        {/* Center Info Block */}
        <div className="space-y-3.5">
          <h2
            id="welcome-modal-title"
            className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-snug text-[#121212] dark:text-white"
          >
            Frontend Practice Showcase
          </h2>

          <div
            className={`p-4 rounded-2xl border text-sm sm:text-[15px] leading-relaxed ${
              isDark
                ? 'bg-[#0b1222]/90 border-slate-800 text-slate-300'
                : 'bg-[#f8faff] border-blue-100 text-gray-600'
            }`}
          >
            <p>
              This website is an{' '}
              <span className="font-bold text-[#0e52ff] dark:text-[#60a5fa]">
                educational project created solely for practice
              </span>{' '}
              — not a real or official booking service.
            </p>
            <p className="mt-2">
              It is a UI/UX recreation inspired by the real{' '}
              <span className="font-semibold text-[#121212] dark:text-white">
                Garibook
              </span>{' '}
              platform to practice modern frontend development.
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['React 18', 'Tailwind CSS', 'GSAP', 'AOS', 'Light & Dark Theme'].map((tech) => (
              <span
                key={tech}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                  isDark
                    ? 'bg-slate-800/80 text-slate-300 border border-slate-700/70'
                    : 'bg-gray-100 text-gray-600 border border-gray-200/70'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-gray-500 dark:text-slate-400">
              {roundedProgress < 100
                ? isPaused
                  ? 'Paused while reading...'
                  : 'Preparing practice interface...'
                : 'Ready to explore!'}
            </span>
            <span className="text-[#0e52ff] dark:text-[#60a5fa] tabular-nums font-bold">
              {roundedProgress}%
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0e52ff] via-[#3b82f6] to-[#fdd300] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-[11px] text-gray-400 dark:text-slate-500">
            Hover card to pause • Esc to enter
          </span>

          <button
            type="button"
            onClick={handleClose}
            className="group inline-flex items-center gap-2.5 bg-[#0e52ff] hover:bg-[#0038c4] text-white font-bold text-sm px-6 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-[0_10px_25px_rgba(14,82,255,0.4)] active:scale-95"
          >
            <span>Enter Website</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
