import React from 'react';

export default function Marquee() {
  const marqueeText = 'MAPPING THE WORLD • GEOSPATIAL SCIENCE • WEB GIS • ';
  
  // Create an array to duplicate text for continuous seamless looping
  const duplicatedText = Array(12).fill(marqueeText).join('');

  return (
    <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden py-4 md:py-6 bg-[#050505]/40 border-y border-white/5 backdrop-blur-sm select-none">
      {/* Decorative top ambient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-400/25 to-transparent" />
      
      <div className="flex w-max whitespace-nowrap">
        {/* Scrolling text element */}
        <div className="animate-marquee inline-block text-sm md:text-base font-mono tracking-[0.25em] text-white/50 uppercase">
          {duplicatedText}
        </div>
      </div>
      
      {/* Decorative bottom ambient line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
    </div>
  );
}
