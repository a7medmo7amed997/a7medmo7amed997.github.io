import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Hls from 'hls.js';
import { Linkedin, Github, MessageCircle, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const marqueeText = 'MAPPING THE WORLD • GEOSPATIAL SCIENCE • WEB GIS • ';

  // Setup video src on mount
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const videoSrc = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4';

    if (Hls.isSupported()) {
      try {
        const hls = new Hls({
          maxMaxBufferLength: 10,
          enableWorker: false, // Prevents security errors in sandboxed iframes
        });
        hls.loadSource(videoSrc);
        hls.attachMedia(video);
        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            console.warn('Fatal HLS error in Footer, falling back:', data);
            video.src = videoSrc;
          }
        });
        return () => {
          hls.destroy();
        };
      } catch (err) {
        console.warn('Footer HLS construction failed, falling back:', err);
        video.src = videoSrc;
      }
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
    }
  }, []);

  // Marquee translation tween using GSAP
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const ctx = gsap.context(() => {
      gsap.to(marquee, {
        xPercent: -50,
        duration: 35,
        ease: 'none',
        repeat: -1,
      });
    }, marquee);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative pt-20 sm:pt-28 md:pt-36 pb-0 px-0 overflow-hidden text-white flex flex-col justify-between min-h-[85vh] sm:min-h-[90vh] lg:min-h-screen z-10 w-full mt-20 sm:mt-28 md:mt-36 bg-[#030303]"
    >
      {/* Background flipped video with heavy overlay */}
      <div className="absolute inset-0 w-full h-full select-none pointer-events-none overflow-hidden z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setIsVideoLoaded(true)}
          className={`absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] z-0 transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-40' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-black/70 z-[1]" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#030303] to-transparent z-[2]" />
      </div>

      {/* GSAP Marquee Container */}
      <div className="relative z-10 w-full overflow-hidden border-y border-white/10 py-6 sm:py-8 md:py-10 my-8 sm:my-12 md:my-16 select-none">
        <div ref={marqueeRef} className="flex gap-4 w-max whitespace-nowrap">
          <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans uppercase tracking-tight text-white/20 select-none">
            {marqueeText.repeat(8)}
          </span>
          <span className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans uppercase tracking-tight text-white/20 select-none">
            {marqueeText.repeat(8)}
          </span>
        </div>
      </div>

      {/* Main CTA: Message section centering Email Button */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6 sm:gap-8 my-12 sm:my-16 md:my-24">
        <span className="text-[10px] sm:text-[11px] text-white/50 uppercase tracking-[0.35em] font-semibold">
          Get in Touch
        </span>

        <h2 className="text-3xl min-[360px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-semibold tracking-tight leading-none mb-1">
          Let's map <span className="font-serif italic text-emerald-400 font-normal">together</span>
        </h2>

        <p className="text-[11px] sm:text-xs md:text-sm text-white/60 max-w-md mx-auto mb-4 sm:mb-6 leading-relaxed">
          Available for full-time roles, web mapping consulting, spatial database optimization, or interactive data visualization projects.
        </p>

        {/* Email Button with gradient hover ring */}
        <a
          href="mailto:ahmedmohamed24997@gmail.com"
          className="group relative rounded-full text-[10px] min-[360px]:text-xs sm:text-sm font-semibold px-4 min-[360px]:px-6 sm:px-8 py-3 sm:py-4 bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-colors active:scale-[0.98] inline-flex items-center justify-center gap-1.5 sm:gap-2 shadow-2xl animate-pulse max-w-full overflow-hidden"
        >
          {/* Accent hover background masking */}
          <div className="absolute inset-0 p-[2px] bg-gradient-to-r from-[#00f2a5] to-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-full h-full bg-[#030303] rounded-full" />
          </div>
          <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 truncate max-w-full">
            <span className="truncate">ahmedmohamed24997@gmail.com</span>
            <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 shrink-0">
              ↗
            </span>
          </span>
        </a>

        {/* Social Media Links under Gmail button */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-6 max-w-full">
          <a
            href="tel:+966539826756"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <Phone size={13} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/80 shrink-0" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide whitespace-nowrap">Call</span>
          </a>

          <a
            href="http://wa.me/+966539826756"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <MessageCircle size={13} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/80 shrink-0" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide whitespace-nowrap">WhatsApp</span>
          </a>

          <a
            href="mailto:ahmedmohamed24997@gmail.com"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <Mail size={13} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/80 shrink-0" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide whitespace-nowrap">Email</span>
          </a>

          <a
            href="http://www.linkedin.com/in/ahmed-mohamed-abdel-rahim-2310ba20b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <Linkedin size={13} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/80 shrink-0" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide whitespace-nowrap">LinkedIn</span>
          </a>
          
          <a
            href="https://github.com/a7medmo7amed997"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <Github size={13} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/80 shrink-0" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide whitespace-nowrap">GitHub</span>
          </a>
        </div>
      </div>

      {/* BOTTOM FOOTER BAR */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 mt-16 sm:mt-24 md:mt-32 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-8 sm:pt-10 pb-10 sm:pb-12 border-t border-white/10 select-none">
        {/* Social Links */}
        <div className="flex items-center gap-6 md:gap-8 text-[11px] sm:text-xs text-white/50">
          <a
            href="tel:+966539826756"
            className="hover:text-emerald-400 transition-colors duration-200"
          >
            Call
          </a>
          <a
            href="http://wa.me/+966539826756"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors duration-200"
          >
            WhatsApp
          </a>
          <a
            href="mailto:ahmedmohamed24997@gmail.com"
            className="hover:text-emerald-400 transition-colors duration-200"
          >
            Email
          </a>
          <a
            href="http://www.linkedin.com/in/ahmed-mohamed-abdel-rahim-2310ba20b"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/a7medmo7amed997"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors duration-200"
          >
            GitHub
          </a>
        </div>

        {/* Copyright notice */}
        <div className="text-[10px] sm:text-[11px] text-white/40 font-mono text-center sm:text-right">
          © {new Date().getFullYear()} Ahmed Mohamed. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
