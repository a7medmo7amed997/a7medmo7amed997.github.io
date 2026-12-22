import { motion } from 'motion/react';

interface SectionSkeletonProps {
  height?: string;
  cardsCount?: number;
}

export default function SectionSkeleton({ height = '450px', cardsCount = 3 }: SectionSkeletonProps) {
  return (
    <div 
      style={{ minHeight: height }}
      className="w-full relative flex flex-col justify-center items-center py-16 px-4 border border-white/5 bg-neutral-950/20 backdrop-blur-md rounded-3xl overflow-hidden select-none"
    >
      {/* Dynamic ambient grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.01)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Pulsing Loading Core */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-10">
        {/* Header/Title Skeleton */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-2 w-20 bg-emerald-500/20 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.15)]" />
          <div className="h-8 w-48 md:w-64 bg-white/5 rounded-xl animate-pulse" />
          <div className="h-3 w-32 md:w-48 bg-white/5 rounded-full animate-pulse mt-1" />
        </div>

        {/* Dynamic Cards Grid Skeleton */}
        <div className={`grid grid-cols-1 md:grid-cols-${Math.min(cardsCount, 3)} gap-6 w-full mt-4`}>
          {Array.from({ length: cardsCount }).map((_, i) => (
            <div 
              key={i}
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] flex flex-col gap-4 relative overflow-hidden h-[180px]"
            >
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.02] to-transparent animate-shimmer" />
              <div className="flex justify-between items-start">
                <div className="h-10 w-10 rounded-xl bg-white/5 animate-pulse" />
                <div className="h-3 w-16 bg-white/5 rounded-full animate-pulse" />
              </div>
              <div className="h-4 w-3/4 bg-white/5 rounded-lg animate-pulse mt-2" />
              <div className="h-3 w-1/2 bg-white/5 rounded-full animate-pulse" />
              <div className="h-3 w-5/6 bg-white/5 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
