import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button only after scrolling past the hero section (e.g. 400px)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to set the state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          style={{ willChange: 'transform, opacity' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-50 flex items-center justify-center group"
        >
          {/* Subtle Ambient Beacon Glow behind the button */}
          <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Tooltip on hover */}
          <div className="absolute right-16 bg-emerald-950/90 border border-emerald-500/20 backdrop-blur-md px-3.5 py-1.5 rounded-2xl text-[10px] tracking-widest uppercase font-mono text-white/70 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-[0_4px_20px_rgba(0,0,0,0.6)] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Back to Top</span>
          </div>

          <button
            onClick={scrollToTop}
            id="back-to-top-button"
            aria-label="Back to Top"
            className="relative w-12 h-12 rounded-full flex items-center justify-center liquid-glass hover:bg-emerald-900/80 border border-white/10 hover:border-emerald-500/30 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden shadow-lg"
          >
            {/* Centered Arrow Up Icon with hover translate */}
            <ArrowUp className="w-4 h-4 text-white/80 group-hover:text-emerald-400 group-hover:-translate-y-1 transition-all duration-300 relative z-10" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
