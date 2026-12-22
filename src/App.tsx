/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/ScrollProgressBar';
import Home from './components/Home';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import ScrollAnimate from './components/ScrollAnimate';
import TopographicBackground from './components/TopographicBackground';
import LoadingScreen from './components/LoadingScreen';
import SectionSkeleton from './components/SectionSkeleton';
import { AnimatePresence, motion } from 'motion/react';
import { useActiveSectionTitle } from './hooks/useActiveSectionTitle';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';

// Lazy load non-critical heavy sections
const Resume = lazy(() => import('./components/Resume'));
const PortfolioGallery = lazy(() => import('./components/PortfolioGallery'));
const Services = lazy(() => import('./components/Services'));
const Recommendations = lazy(() => import('./components/Recommendations'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  // Show the intro once per browser session, and never to people who ask the
  // system for reduced motion.
  const [loading, setLoading] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem('introSeen') !== '1';
    } catch {
      return true;
    }
  });
  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem('introSeen', '1'); } catch { /* storage may be blocked */ }
    setLoading(false);
  }, []);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  
  // Custom hook to dynamically update document title based on section in view
  useActiveSectionTitle();

  // Global keyboard shortcuts for smooth section-by-section navigation
  useKeyboardNavigation();

  // Ensure background video plays continuously and bypasses any aggressive autoplay blocks
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const forcePlay = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Ignore normal browser autoplay blocks and retry on next interaction
        });
      }
    };

    // Force play on load/mount
    forcePlay();

    // Re-play if paused unexpectedly (e.g. by system power-saving modes or browser background limits)
    const handlePause = () => {
      forcePlay();
    };
    video.addEventListener('pause', handlePause);

    // Keep trying to play on user interaction to overcome initial browser autoplay policies
    const handleInteraction = () => {
      forcePlay();
    };
    window.addEventListener('click', handleInteraction, { once: true });
    window.addEventListener('touchstart', handleInteraction, { once: true });
    window.addEventListener('scroll', handleInteraction, { once: true });

    // Try to play again when tab is visible again
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        forcePlay();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Backup interval checking every 1.5 seconds to guarantee active play status
    const intervalId = setInterval(forcePlay, 1500);

    return () => {
      video.removeEventListener('pause', handlePause);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-white selection:bg-white/20 selection:text-white">
      {/* Deep black backplane to support negative z-index graphics */}
      <div className="fixed inset-0 -z-30 bg-black pointer-events-none" />

      {/* Premium Loading Preloader */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50"
          >
            <LoadingScreen onComplete={finishIntro} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* GPU Accelerated WebGL Topographic Shader Background */}
      <TopographicBackground />

      {/* Full-width Absolute Video Background at the Hero Section (Home) */}
      <div className="absolute top-0 left-0 right-0 w-full h-[100vh] select-none pointer-events-none overflow-hidden -z-20">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover z-10 opacity-60"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4"
        />
        {/* Soft gradient transition into the dark background */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#030303] to-transparent z-20" />
      </div>
      <Navbar />
      <ScrollProgressBar />

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-full md:max-w-[98%] lg:max-w-[95%] xl:max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto pt-28 pb-12 px-4 sm:px-6 md:px-10 lg:px-12 min-h-screen flex flex-col gap-12 md:gap-16 lg:gap-24">
        <ScrollAnimate direction="none" duration={1000}>
          <Home />
        </ScrollAnimate>
        
        <Marquee />
        
        <ScrollAnimate direction="up" duration={900} distance={40}>
          <About />
        </ScrollAnimate>

        {/* Work comes straight after About: it is what visitors came to see. */}
        <ScrollAnimate direction="up" duration={900} distance={40}>
          <Suspense fallback={<SectionSkeleton height="600px" cardsCount={3} />}>
            <PortfolioGallery />
          </Suspense>
        </ScrollAnimate>

        <ScrollAnimate direction="up" duration={900} distance={40}>
          <Skills />
        </ScrollAnimate>

        <Suspense fallback={<SectionSkeleton height="500px" cardsCount={3} />}>
          <Resume />
        </Suspense>

        <ScrollAnimate direction="up" duration={900} distance={40}>
          <Suspense fallback={<SectionSkeleton height="400px" cardsCount={3} />}>
            <Services />
          </Suspense>
        </ScrollAnimate>

        <ScrollAnimate direction="up" duration={900} distance={40}>
          <Suspense fallback={<SectionSkeleton height="350px" cardsCount={2} />}>
            <Recommendations />
          </Suspense>
        </ScrollAnimate>

        <ScrollAnimate direction="up" duration={900} distance={40}>
          <Suspense fallback={<SectionSkeleton height="500px" cardsCount={1} />}>
            <Contact />
          </Suspense>
        </ScrollAnimate>

      </main>

      <Footer />

      {/* Floating Back to Top with circular progress */}
      <BackToTop />

      {/* Custom premium interactive cursor */}
      <CustomCursor />
    </div>
  );
}

