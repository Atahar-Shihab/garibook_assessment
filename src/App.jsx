import React, { useState, useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingWidget from './components/BookingWidget';
import StatsCounter from './components/StatsCounter';
import Services from './components/Services';
import FreedomSection from './components/FreedomSection';
import PeopleTogether from './components/PeopleTogether';
import BookingArrival from './components/BookingArrival';
import SmartDriver from './components/SmartDriver';
import NewsroomSlider from './components/NewsroomSlider';
import PassengerReviews from './components/PassengerReviews';
import BlogSection from './components/BlogSection';
import DownloadApp from './components/DownloadApp';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';

export default function App() {
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const progressBarRef = useRef(null);

  // Initialize AOS, IntersectionObserver, and MutationObserver so both initial
  // and dynamically mounted elements (e.g., inside tabs) reveal smoothly on scroll
  useEffect(() => {
    AOS.init({
      duration: 850,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      once: false,
      mirror: false,
      offset: 50,
    });

    const handleLoad = () => AOS.refresh();
    window.addEventListener('load', handleLoad);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target;
          const delayAttr = target.getAttribute('data-aos-delay');
          if (entry.isIntersecting) {
            if (delayAttr) {
              target.style.transitionDelay = `${delayAttr}ms`;
            }
            target.classList.add('aos-animate');
          } else {
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight) {
              target.style.transitionDelay = '0ms';
              target.classList.remove('aos-animate');
            }
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    const observeAllAnimated = () => {
      const elements = document.querySelectorAll('[data-aos]');
      elements.forEach((el) => observer.observe(el));
    };

    observeAllAnimated();

    // Re-observe dynamically rendered tab panels or interactive widgets without scanning text ticks
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.addedNodes.length === 0) continue;
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches?.('[data-aos]')) {
            observer.observe(node);
          }
          node.querySelectorAll?.('[data-aos]').forEach((el) => observer.observe(el));
        });
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener('load', handleLoad);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  // Track scroll progress bar via rAF + toggle Scroll-to-Top button visibility
  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setShowScrollTop(scrollY > 240);

      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen relative bg-white dark:bg-[#070b14] text-[#121212] dark:text-slate-100 transition-colors duration-300">
      {/* ── Initial Educational Loading Modal ── */}
      {showWelcomeModal && (
        <WelcomeModal onComplete={() => setShowWelcomeModal(false)} />
      )}

      {/* ── Sleek Top Scroll Progress Bar ── */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[90] pointer-events-none bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-gradient-to-r from-[#0e52ff] via-[#3b82f6] to-[#fdd300] shadow-[0_0_10px_rgba(14,82,255,0.45)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* ── Fixed Sticky Navbar ── */}
      <Navbar />

      {/* ── Hero Section with Animated Typewriter ── */}
      <Hero startAnimation={!showWelcomeModal} />

      {/* ── Interactive Booking Widget ── */}
      <BookingWidget />

      {/* ── Animated Stats Counter with Moving City & Car ── */}
      <StatsCounter />

      {/* ── Tabbed Services Section ── */}
      <Services />

      {/* ── Freedom in Every Journey Dark Showcase ── */}
      <FreedomSection />

      {/* ── More Than Miles - People Together ── */}
      <PeopleTogether />

      {/* ── From Booking to Arrival Bento Grid ── */}
      <BookingArrival />

      {/* ── 0% Commission Smart Driver Banner ── */}
      <SmartDriver />

      {/* ── Newsroom Press Coverage Slider ── */}
      <NewsroomSlider />

      {/* ── Passenger Video Testimonials ── */}
      <PassengerReviews />

      {/* ── Travel Blogs & Guides Preview ── */}
      <BlogSection />

      {/* ── Download Garibook Mobile App Banner ── */}
      <DownloadApp />

      {/* ── Full 4-Tier Footer ── */}
      <Footer />

      {/* ── Floating Action Buttons ── */}
      {/* 1. Scroll to Top (Smooth fade + slide entrance/exit) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-[97px] right-6 sm:right-9 z-50 w-11 h-11 rounded-xl bg-[#0e52ff] hover:bg-[#0038c4] text-white flex items-center justify-center shadow-lg dark:shadow-[0_10px_28px_rgba(14,82,255,0.4)] transition-all duration-300 active:scale-95 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-4 scale-90 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.8} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* 2. Floating Support Chat */}
      <button
        type="button"
        className="fixed bottom-[32px] right-6 sm:right-9 z-50 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#0e52ff] hover:bg-[#0038c4] text-white flex items-center justify-center shadow-2xl dark:shadow-[0_10px_30px_rgba(14,82,255,0.5)] transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Support Chat"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </button>
    </div>
  );
}
