import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ isOpen, message, onClose, duration = 4500 }: ToastProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 15, scale: 0.95, filter: "blur(4px)" }}
          transition={{ type: "spring", stiffness: 350, damping: 26 }}
          className="fixed bottom-6 right-6 z-[120] flex items-center gap-3.5 pl-4 pr-3.5 py-3.5 rounded-2xl bg-neutral-950/85 backdrop-blur-xl border border-emerald-500/25 shadow-[0_20px_50px_rgba(16,185,129,0.1)] max-w-sm"
        >
          {/* Subtle Green Light Leak Background Glow */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-2xl pointer-events-none -z-10 blur-[1px]" />
          
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>

          <div className="flex flex-col min-w-0 pr-1">
            <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase font-sans mb-0.5">
              Transmission Complete
            </span>
            <span className="text-xs text-white/80 font-serif leading-tight">
              {message}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/5 text-white/30 hover:text-white transition-colors cursor-pointer shrink-0 ml-1.5"
            aria-label="Close notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          {/* Progress bar line showing remaining duration */}
          <motion.div
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: duration / 1000, ease: "linear" }}
            className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-emerald-500/40 to-teal-400/40"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
