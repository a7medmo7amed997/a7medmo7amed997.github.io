import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variants?: any;
  key?: React.Key;
}

export default function TiltCard({ children, className = '', variants, ...props }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasHover, setHasHover] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(hover: hover)');
      setHasHover(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setHasHover(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  const handleMouseEnter = () => {
    if (!hasHover) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!hasHover) return;
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hasHover && isHovered
          ? 'scale3d(1.03, 1.03, 1.03)'
          : 'scale3d(1, 1, 1)',
        transition: isHovered
          ? 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.3s, border-color 0.3s, box-shadow 0.3s'
          : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s, border-color 0.3s, box-shadow 0.3s',
        willChange: 'transform',
      }}
      className={`relative select-none ${className} ${
        hasHover && isHovered ? 'shadow-[0_10px_30px_rgba(255,255,255,0.08)] border-white/30 bg-white/[0.05]' : ''
      }`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
