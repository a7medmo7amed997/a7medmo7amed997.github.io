import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rAFId: number;
    let isTicking = false;

    const handleScroll = () => {
      if (isTicking) return;
      isTicking = true;

      rAFId = window.requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const progress = (window.scrollY / totalHeight) * 100;
          setScrollProgress(progress);
        } else {
          setScrollProgress(0);
        }
        isTicking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initial calculation
    handleScroll();

    // Re-calculate on window resize to ensure full accuracy
    const handleResize = () => {
      handleScroll();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rAFId);
    };
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 right-0 h-[2px] bg-white/[0.02] backdrop-blur-[0.5px] z-[200] pointer-events-none overflow-hidden"
      id="reading-progress-bar-container"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 origin-left"
        style={{ 
          width: `${scrollProgress}%`,
          boxShadow: '0 0 10px rgba(52, 211, 153, 0.85), 0 0 4px rgba(45, 212, 191, 0.4)',
          transition: 'width 150ms cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}
