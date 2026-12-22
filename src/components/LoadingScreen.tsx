import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

// The intro is decoration, not a real progress bar, so it is kept short.
const INTRO_MS = 1200;

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number | null>(null);

  // Elegant, creative rotating words for the center stage
  const words = ["Design", "Create", "Inspire"];
  // Map count 0-100 to three words cycling every ~400ms over the intro
  const currentWordIndex = Math.min(Math.floor((count / 100) * words.length), words.length - 1);

  // Dynamic system/GIS status logs depending on progress percentage
  const getStatusLog = (progress: number) => {
    if (progress < 25) return "INITIALIZING_GEOSPATIAL_CORE";
    if (progress < 50) return "MAPPING_SPATIAL_DATABASES";
    if (progress < 75) return "STRUCTURING_LIQUID_INTERFACES";
    if (progress < 95) return "OPTIMIZING_DIGITAL_CARTOGRAPHY";
    return "SYSTEM_BOOT_COMPLETE";
  };

  useEffect(() => {
    let animationFrameId: number;
    let timerId: ReturnType<typeof setTimeout>;

    const tick = (timestamp: number) => {
      if (!startTime.current) {
        startTime.current = timestamp;
      }
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / INTRO_MS, 1);
      const nextCount = Math.floor(progress * 100);

      setCount(nextCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        timerId = setTimeout(() => {
          onComplete();
        }, 150);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    // Animation frames pause in background tabs, so a plain timer guarantees
    // the intro always ends.
    const safetyId = setTimeout(onComplete, INTRO_MS + 400);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (timerId) clearTimeout(timerId);
      clearTimeout(safetyId);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col justify-between p-8 md:p-12 lg:p-16 select-none overflow-hidden text-white font-sans">
      {/* Background radial spotlight flare & micro-grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_75%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Header Section */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <motion.div
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-[10px] md:text-xs text-white/40 uppercase tracking-[0.4em] font-medium"
        >
          Ahmed Mohamed
        </motion.div>
        
      </div>

      {/* Center: Beautiful dynamic word rotating stage */}
      <div className="relative z-10 flex flex-col justify-center items-center h-40">
        <AnimatePresence mode="wait">
          <motion.h2
            key={currentWordIndex}
            initial={{ y: 24, opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, opacity: 0.9, filter: "blur(0px)" }}
            exit={{ y: -24, opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-medium italic text-white text-center tracking-normal"
          >
            {words[currentWordIndex]}
          </motion.h2>
        </AnimatePresence>
      </div>

      {/* Bottom section with progress bar & counter */}
      <div className="relative z-10 flex flex-col gap-6 md:gap-8 w-full">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] md:text-[10px] text-white/30 uppercase tracking-[0.25em] font-mono">
              SYSTEM_BOOT_INITIALIZED
            </span>
            <div className="font-mono text-[10px] md:text-xs text-emerald-400/80 tracking-widest uppercase transition-all duration-300">
              &gt; {getStatusLog(count)}
            </div>
          </div>
          
          {/* Large dynamic premium counter */}
          <div className="text-6xl md:text-8xl lg:text-9xl font-display font-normal text-white leading-none tracking-tighter tabular-nums select-none opacity-90">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Dynamic, thin sleek progress bar with green/teal shadow glow */}
        <div className="relative w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 rounded-full origin-left transition-transform duration-75 ease-out"
            style={{
              transform: `scaleX(${count / 100})`,
              width: "100%",
              boxShadow: "0 0 10px rgba(52, 211, 153, 0.6)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
