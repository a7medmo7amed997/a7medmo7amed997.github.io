import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useActiveSectionTitle } from '../hooks/useActiveSectionTitle';

export default function Navbar() {
  const activeSection = useActiveSectionTitle();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);

  useEffect(() => {
    const checkModal = () => {
      setIsPortfolioModalOpen(document.body.classList.contains('portfolio-modal-open'));
    };

    // Initial check
    checkModal();

    // Observe body class changes
    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skills', label: 'Skills' },
    { id: 'resume', label: 'Resume' },
    { id: 'services', label: 'Services' },
    { id: 'recommendations', label: 'Recommendations' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    let rAFId: number;
    let isTicking = false;

    // Manage state for compact scroll background
    const handleScroll = () => {
      if (isTicking) return;
      isTicking = true;

      rAFId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30);
        isTicking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rAFId);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Dynamic offset based on the active navbar state (scrolled state vs default)
      const offset = scrolled ? 80 : 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setIsOpen(false);

      // Accessibility: manage programmatic focus after navigation
      // Ensure the target element is focusable
      if (!element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '-1');
        // Clear outline style so programmatically focused elements don't get a default browser focus ring unless using keyboard
        element.style.outline = 'none';
      }

      // Delay focus slightly so the smooth scroll starts and transitions smoothly without layout stuttering
      setTimeout(() => {
        element.focus({ preventScroll: true });
      }, 600);
    }
  };

  const menuVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: { 
      opacity: 1, 
      backdropFilter: "blur(24px)",
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
    },
    exit: { 
      opacity: 0, 
      backdropFilter: "blur(0px)",
      transition: { duration: 0.25, ease: "easeIn" }
    }
  };

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 350, damping: 26 } 
    }
  };

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (isPortfolioModalOpen) return null;

  return (
    <>
      {/* Desktop Navbar */}
      <nav 
        onMouseLeave={() => setHoveredId(null)}
        className={`fixed left-1/2 -translate-x-1/2 z-[100] rounded-full hidden md:flex items-center gap-1 transition-all duration-500 ease-[0.16,1,0.3,1] ${
          scrolled 
            ? 'top-4 px-2 py-1.5 bg-neutral-950/90 backdrop-blur-3xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.9),0_0_20px_rgba(16,185,129,0.02)] scale-95' 
            : 'top-7 px-3 py-2 bg-neutral-950/50 backdrop-blur-xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
        } max-w-[95vw]`}
      >
        {links.map(l => (
          <button 
            key={l.id} 
            onClick={() => scrollToSection(l.id)}
            onMouseEnter={() => setHoveredId(l.id)}
            className={`group relative px-4 py-2.5 rounded-full font-mono text-[10px] lg:text-[11px] font-bold tracking-[0.12em] uppercase transition-all duration-300 active:scale-95 whitespace-nowrap z-10 flex items-center gap-1.5 ${
              activeSection === l.id ? 'text-emerald-300' : 'text-white/40 hover:text-white/85'
            }`}
          >
            <span>{l.label}</span>

            {/* Active Highlight Pill */}
            {activeSection === l.id && (
              <motion.div
                layoutId="active-nav-pill"
                className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-full -z-10 shadow-[0_4px_20px_rgba(16,185,129,0.12),inset_0_1px_1px_rgba(255,255,255,0.05)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}

            {/* Hover Highlight Sliding Pill */}
            {hoveredId === l.id && activeSection !== l.id && (
              <motion.div
                layoutId="hover-nav-pill"
                className="absolute inset-0 bg-white/[0.04] border border-white/5 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 26 }}
              />
            )}
          </button>
        ))}
      </nav>

      {/* Mobile/Tablet Floating Top-Bar */}
      <div className={`fixed left-1/2 -translate-x-1/2 z-[100] flex items-center justify-between w-[92vw] max-w-md rounded-full px-6 py-2.5 md:hidden transition-all duration-300 ${
        scrolled || isOpen
          ? 'top-4 bg-neutral-950/90 backdrop-blur-3xl border border-white/10 shadow-[0_16px_36px_rgba(0,0,0,0.8),0_0_15px_rgba(16,185,129,0.03)]' 
          : 'top-5 bg-neutral-950/60 backdrop-blur-xl border border-white/5 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
      }`}>
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <span className="text-[11px] font-bold tracking-[0.25em] text-white uppercase font-mono">
            {links.find(l => l.id === activeSection)?.label || 'Home'}
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-white hover:text-white/80 active:scale-90 transition-all p-2 rounded-full hover:bg-white/10 bg-white/5 border border-white/10 hover:border-emerald-500/30"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-4 h-4 text-emerald-400" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile/Tablet Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[90] bg-neutral-950/98 backdrop-blur-3xl flex flex-col justify-center items-center p-6 md:hidden"
          >
            {/* Ambient glow decoration */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div 
              variants={listVariants}
              className="flex flex-col items-center gap-3.5 w-full max-w-[280px] relative z-10"
            >
              {links.map(l => (
                <motion.button
                  key={l.id}
                  variants={itemVariants}
                  onClick={() => scrollToSection(l.id)}
                  className={`w-full py-4 px-6 rounded-full font-mono text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 active:scale-95 border text-center flex items-center justify-center ${
                    activeSection === l.id 
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 shadow-[0_0_24px_rgba(52,211,153,0.15)] font-bold' 
                      : 'text-white/50 border-white/5 bg-white/[0.01] hover:text-white hover:bg-white/[0.05] hover:border-white/10'
                  }`}
                >
                  <span>{l.label}</span>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

