import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface SectionHeaderProps {
  titleText: string;
  titleAccent?: string;
  accentItalic?: boolean;
  accentFontSerif?: boolean;
  subtitle?: string;
  description?: string;
  className?: string;
  id?: string;
  alignment?: 'center' | 'left';
}

export default function SectionHeader({
  titleText,
  titleAccent,
  accentItalic = true,
  accentFontSerif = false,
  subtitle,
  description,
  className = '',
  id,
  alignment = 'center',
}: SectionHeaderProps) {
  const [ref, inView] = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
    triggerOnce: true,
  });

  const alignClasses = alignment === 'center' ? 'items-center text-center' : 'items-start text-left';
  const dividerAlignClasses = alignment === 'center' ? 'mx-auto' : 'mr-auto';

  // Core bezier curve for premium modern motion curves
  const easeBezier = 'cubic-bezier(0.16, 1, 0.3, 1)';

  return (
    <div
      ref={ref}
      id={id}
      className={`flex flex-col ${alignClasses} ${className} select-none`}
    >
      {/* Title with Fade-In-Up Animation */}
      <h2
        className="text-4xl sm:text-5xl font-display font-medium tracking-wide text-white mb-3"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
          transition: `opacity 1000ms ${easeBezier}, transform 1000ms ${easeBezier}`,
          willChange: 'opacity, transform',
        }}
      >
        {titleText}{' '}
        {titleAccent && (
          <span
            className={`text-emerald-400 ${accentItalic ? 'italic' : ''} ${
              accentFontSerif ? 'font-serif' : ''
            }`}
          >
            {titleAccent}
          </span>
        )}
      </h2>

      {/* Drawing Line Animation: Expands outward from center (or starts from left for left aligned) */}
      <div
        className={`h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/60 to-emerald-500/0 rounded-full transition-all duration-[1000ms] ${dividerAlignClasses}`}
        style={{
          width: inView ? '64px' : '0px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'scaleX(1)' : 'scaleX(0)',
          transition: `width 1000ms ${easeBezier} 200ms, opacity 1000ms ${easeBezier} 200ms, transform 1000ms ${easeBezier} 200ms`,
          transformOrigin: alignment === 'center' ? 'center' : 'left',
          willChange: 'width, opacity, transform',
        }}
      />

      {/* Subtitle with Fade-In-Up Animation & longer stagger delay */}
      {subtitle && (
        <span
          className="font-raleway text-sm sm:text-base md:text-lg font-bold tracking-[0.2em] text-emerald-400 uppercase mt-4"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
            transition: `opacity 1000ms ${easeBezier} 400ms, transform 1000ms ${easeBezier} 400ms`,
            willChange: 'opacity, transform',
          }}
        >
          {subtitle}
        </span>
      )}

      {/* Description Paragraph with Fade-In-Up Animation & longest stagger delay */}
      {description && (
        <p
          className="text-base sm:text-lg text-white/65 leading-relaxed font-serif max-w-2xl mt-6 px-4"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
            transition: `opacity 1000ms ${easeBezier} 600ms, transform 1000ms ${easeBezier} 600ms`,
            willChange: 'opacity, transform',
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
