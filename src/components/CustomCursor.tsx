import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [projectHovered, setProjectHovered] = useState(false);
  const [textInputHovered, setTextInputHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  // Smooth position tracking with ultra-fluid spring configuration
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 35, stiffness: 450, mass: 0.35 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Dynamic spring values for fluid squish & stretch
  const cursorScaleX = useSpring(1, { damping: 25, stiffness: 350 });
  const cursorScaleY = useSpring(1, { damping: 25, stiffness: 350 });
  const cursorRotation = useSpring(0, { damping: 30, stiffness: 320 });

  useEffect(() => {
    // Disable custom cursor on mobile/touch screens
    const checkDevice = () => {
      const mobile = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    let lastX = 0;
    let lastY = 0;
    let lastTime = Date.now();
    let stopTimeout: number;
    let hasMoved = false;

    let scrollAnimationFrame: number;
    let scrollDebounceTimeout: number;

    const handleScroll = () => {
      if (!hasMoved) return;

      // 1. Throttled update using requestAnimationFrame to keep scrolling buttery smooth (60fps+)
      if (!scrollAnimationFrame) {
        scrollAnimationFrame = window.requestAnimationFrame(() => {
          scrollAnimationFrame = 0;
          const elementUnderCursor = document.elementFromPoint(lastX, lastY);
          if (elementUnderCursor) {
            handleMouseOver({ target: elementUnderCursor } as unknown as MouseEvent);
          }
        });
      }

      // 2. Debounced update to perfectly settle the cursor state once the scrolling stops
      window.clearTimeout(scrollDebounceTimeout);
      scrollDebounceTimeout = window.setTimeout(() => {
        const elementUnderCursor = document.elementFromPoint(lastX, lastY);
        if (elementUnderCursor) {
          handleMouseOver({ target: elementUnderCursor } as unknown as MouseEvent);
        }
      }, 150);
    };

    const moveCursor = (e: MouseEvent) => {
      const now = Date.now();
      const dt = now - lastTime;

      if (dt > 0) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Calculate velocity (pixels per millisecond)
        const speed = Math.min(distance / dt, 15);

        // Stretch in direction of movement, squish perpendicular to it
        const stretch = 1 + speed * 0.04;
        const squish = 1 - speed * 0.02;

        cursorScaleX.set(stretch);
        cursorScaleY.set(squish);

        // Angle of movement for rotation alignment
        if (distance > 1.5) {
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);
          cursorRotation.set(angle);
        }

        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
      }

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      setIsMoving(true);
      hasMoved = true;

      // Liquid return to circle when movement pauses
      window.clearTimeout(stopTimeout);
      stopTimeout = window.setTimeout(() => {
        cursorScaleX.set(1);
        cursorScaleY.set(1);
        setIsMoving(false);
      }, 60);
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    // Global Hover Event delegation
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorElement = target.closest('[data-cursor]');
      if (cursorElement) {
        const title = cursorElement.getAttribute('data-cursor-title') || "";
        const details = cursorElement.getAttribute('data-cursor-details') || "";
        
        setProjectHovered(prev => {
          if (!prev) return true;
          return prev;
        });
        setProjectTitle(prev => {
          if (prev !== title) return title;
          return prev;
        });
        setProjectDetails(prev => {
          if (prev !== details) return details;
          return prev;
        });
      } else {
        setProjectHovered(prev => {
          if (prev) return false;
          return prev;
        });
        setProjectTitle(prev => {
          if (prev !== "") return "";
          return prev;
        });
        setProjectDetails(prev => {
          if (prev !== "") return "";
          return prev;
        });
      }

      const isInput = !!(target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.closest('input') || target.closest('textarea'));
      setTextInputHovered(prev => {
        if (prev !== isInput) return isInput;
        return prev;
      });

      const isInteractive = !!(
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      );

      setHovered(prev => {
        if (prev !== isInteractive) return isInteractive;
        return prev;
      });
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.clearTimeout(stopTimeout);
      window.clearTimeout(scrollDebounceTimeout);
      window.cancelAnimationFrame(scrollAnimationFrame);
    };
  }, [cursorX, cursorY, isVisible, cursorScaleY, cursorScaleX, cursorRotation]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer elegant halo ring */}
      <motion.div
        id="custom-cursor-outer"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          x: '-50%',
          y: '-50%',
          scaleX: (projectHovered || textInputHovered) ? 1 : cursorScaleX,
          scaleY: (projectHovered || textInputHovered) ? 1 : cursorScaleY,
          rotate: (projectHovered || textInputHovered) ? 0 : cursorRotation,
          willChange: 'transform',
        }}
        animate={{
          width: projectHovered 
            ? 144 
            : textInputHovered 
              ? 3 
              : isClicked 
                ? 48 
                : hovered 
                  ? 64 
                  : 32,
          height: projectHovered 
            ? 144 
            : textInputHovered 
              ? 32 
              : isClicked 
                ? 48 
                : hovered 
                  ? 64 
                  : 32,
          borderRadius: textInputHovered ? "4px" : "9999px",
          backgroundColor: projectHovered 
            ? 'rgba(255, 255, 255, 0.03)' 
            : textInputHovered
              ? 'rgba(16, 185, 129, 1)'
              : isClicked
                ? 'rgba(16, 185, 129, 0.15)'
                : hovered 
                  ? 'rgba(255, 255, 255, 0.03)' 
                  : 'rgba(255, 255, 255, 0)',
          borderColor: projectHovered
            ? 'rgba(255, 255, 255, 0.15)'
            : textInputHovered
              ? 'rgba(16, 185, 129, 0)'
              : isClicked
                ? 'rgba(16, 185, 129, 0.8)'
                : hovered 
                  ? 'rgba(255, 255, 255, 0.1)' 
                  : 'rgba(255, 255, 255, 0.25)',
          backdropFilter: projectHovered ? 'blur(16px)' : hovered ? 'blur(4px)' : 'blur(0px)',
          boxShadow: projectHovered 
            ? '0 20px 40px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)' 
            : hovered && !textInputHovered
              ? '0 0 20px rgba(255,255,255,0.05)'
              : 'none',
          mixBlendMode: projectHovered || textInputHovered || isClicked ? 'normal' : 'difference',
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 24,
          mass: 0.8,
        }}
        className="fixed top-0 left-0 pointer-events-none z-[1100] flex items-center justify-center overflow-hidden border"
      >
        {/* Breathing & Rotating idle concentric compass ring */}
        <AnimatePresence>
          {!projectHovered && !textInputHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 rounded-full flex items-center justify-center pointer-events-none"
            >
              {/* Pulsing Outer Aura Core */}
              <motion.div
                animate={(!isMoving && !hovered && !isClicked) ? {
                  scale: [1, 1.08, 1],
                  opacity: [0.3, 0.6, 0.3],
                } : {
                  scale: 1,
                  opacity: hovered ? 1 : 0.3,
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                  ease: "easeInOut",
                }}
                className={`absolute inset-[-1px] rounded-full border pointer-events-none transition-colors duration-500 ${
                  hovered ? 'border-emerald-500/30' : 'border-white/20'
                }`}
              />

              {/* Dotted / Dashed Inner Rotating Compass ring */}
              <motion.div
                animate={{
                  rotate: isMoving ? 0 : 360,
                }}
                transition={isMoving ? {
                  type: 'spring',
                  stiffness: 200,
                  damping: 20,
                } : {
                  repeat: Infinity,
                  duration: 20,
                  ease: "linear",
                }}
                className={`absolute inset-1 rounded-full border border-dashed transition-colors duration-500 ${
                  hovered ? 'border-emerald-400/30' : 'border-white/15'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {projectHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.05 }}
              className="flex flex-col items-center justify-center p-4 text-center w-full h-full antialiased"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="flex items-center justify-center mb-1.5 bg-white/10 rounded-full p-1.5"
              >
                <ArrowUpRight className="w-4 h-4 text-white stroke-[2]" />
              </motion.div>
              <span className="text-[10px] font-sans tracking-[0.15em] font-medium text-white uppercase px-1 leading-tight text-center max-w-[120px] mb-1">
                {projectTitle}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-emerald-400/90 font-medium uppercase truncate max-w-[110px]">
                {projectDetails}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Solid precise center dot */}
      <motion.div
        id="custom-cursor-inner"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        animate={{
          scale: projectHovered || textInputHovered 
            ? 0 
            : isClicked
              ? 1.5
              : hovered 
                ? 0.5 
                : 1,
          backgroundColor: isClicked
            ? 'rgba(16, 185, 129, 1)'
            : hovered 
              ? 'rgba(255, 255, 255, 1)' 
              : 'rgba(255, 255, 255, 1)',
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[110] mix-blend-difference shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      />
    </>
  );
}