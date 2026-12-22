import { motion } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import SectionHeader from './SectionHeader';

interface Recommendation {
  id: number;
  benchmark: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  image?: string;
  rating: number;
  tags: string[];
}

interface QuoteTextProps {
  quote: string;
  isActive: boolean;
  isExpanded: boolean;
  onToggleExpand: (nextState: boolean) => void;
}

const QuoteText = ({ quote, isActive, isExpanded, onToggleExpand }: QuoteTextProps) => {
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const [shouldShowButton, setShouldShowButton] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const checkOverflow = () => {
      if (!isExpanded) {
        setShouldShowButton(el.scrollHeight > el.clientHeight);
      }
    };

    // Tiny timeout to make sure dimensions are parsed correctly by the layout engine
    const timer = setTimeout(checkOverflow, 50);

    window.addEventListener('resize', checkOverflow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkOverflow);
    };
  }, [quote, isExpanded, isActive]);

  return (
    <div className="relative z-10 flex flex-col gap-3">
      <Quote className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-emerald-400/40' : 'text-white/10'}`} />
      <p
        ref={textRef}
        className={`whitespace-pre-line font-serif text-sm sm:text-base leading-relaxed italic transition-colors duration-300 ${
          isActive ? 'text-white/95' : 'text-white/50 group-hover:text-white/70'
        } ${!isExpanded ? 'line-clamp-6' : ''}`}
      >
        "{quote}"
      </p>
      {shouldShowButton && isActive && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleExpand(!isExpanded);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-emerald-200 border border-emerald-500/35 hover:border-emerald-500/60 text-xs font-mono transition-all duration-300 mt-2.5 focus:outline-none cursor-pointer uppercase tracking-wider font-semibold shadow-[0_2px_12px_rgba(16,185,129,0.15)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.25)] active:scale-95 transform-gpu self-start"
        >
          {isExpanded ? 'See less ▲' : 'See more ▼'}
        </button>
      )}
    </div>
  );
};

const PHOTOS = import.meta.env.BASE_URL + 'recommendations/';

const recommendations: Recommendation[] = [
  {
    id: 1,
    benchmark: 'REC-01',
    name: 'Megahed Hassan',
    role: 'Lecturer - Geoinformatics Expert',
    company: 'Megahed managed Ahmed directly',
    avatar: 'MH',
    image: PHOTOS + 'megahed-hassan.webp',
    quote:
      "I have had the pleasure of working with Ahmed as part of the same team, and I can confidently say that he is an exceptional Cartographer, GIS Analyst, and Web Developer with strong technical expertise and a great passion for geospatial solutions.\n\nAhmed consistently demonstrates outstanding skills in spatial analysis, cartographic design, data visualization, and developing web-based GIS applications. His ability to transform complex geospatial data into clear, accurate, and effective visual products adds significant value to our projects.\n\nHe has excellent attention to detail, strong analytical abilities, and a creative approach to solving technical challenges. Ahmed always delivers high-quality work while maintaining accuracy, professionalism, and a strong commitment to project objectives.\n\nWorking with Ahmed has shown his ability to collaborate effectively, understand project requirements, and develop practical GIS solutions that support better decision-making. His combination of GIS knowledge, development skills, and creative thinking makes him a valuable member of any technical team.",
    rating: 5,
    tags: ['Spatial Analysis', 'Web GIS', 'Cartography'],
  },
  {
    id: 2,
    benchmark: 'REC-02',
    name: 'Kamel Allaw, D.Eng',
    role: 'Leadership | Geomatics & Regional planning specialist | Geomatic projects management',
    company: 'Kamel managed Ahmed directly',
    avatar: 'KA',
    image: PHOTOS + 'kamel-allaw.webp',
    quote:
      "Ahmad has a remarkable ability to transform complex data into meaningful insights through well-designed dashboards and clear data visualizations, enabling clients to make informed and confident decisions. Beyond his technical expertise, he consistently thinks outside the box, bringing innovative ideas and practical solutions to every project.",
    rating: 5,
    tags: ['Dashboards', 'Data Visualizations', 'Geomatics'],
  },
  {
    id: 3,
    benchmark: 'REC-03',
    name: "Ala' Mohammad Banat, PMP®, RMP",
    role: 'Geospatial Consultant | Geospatial Technology Expert | Digital Twin Advocate | GIS Strategy Specialist | GIS Integration | GPS and Geodesy Expert',
    company: 'Senior to Ahmed',
    avatar: 'AB',
    image: PHOTOS + 'ala-mohammad-banat.webp',
    quote:
      "I have had the pleasure of working with Ahmed at Alqotr, where he has consistently demonstrated strong technical expertise and dedication. He is a skilled GIS professional with solid experience in spatial analysis, cartography, web mapping, and GeoAI. Ahmed is creative, reliable, and always eager to explore new technologies and improve his skills. I highly recommend him as a valuable professional in the geospatial field.",
    rating: 5,
    tags: ['Spatial Analysis', 'Cartography', 'Web Mapping', 'GeoAI'],
  },
  {
    id: 4,
    benchmark: 'REC-04',
    name: 'Hatim alajrami MEng, PMP®',
    role: 'Sr. Geospatial Projects Manager',
    company: 'Senior to Ahmed (Project Lead)',
    avatar: 'HA',
    image: PHOTOS + 'hatim-alajrami.webp',
    quote:
      "I highly recommend Ahmed as an intelligent, talented, and highly skilled Cartographer, Developer, and GIS Analyst. We worked together on several projects, and he consistently impressed both our team and clients with his ability to clearly and creatively represent the project scope and area of interest through professional maps and spatial solutions.\n\nAhmed also delivered outstanding dashboards and applications using Esri Dashboards and Experience Builder, with fully detailed, well-designed, and user-friendly interfaces that greatly supported project visualization and decision-making.\n\nHe always makes an excellent first impression, and clients regularly provide very positive feedback on his work. Many of his maps and layouts were printed and displayed at client headquarters and managers' offices, reflecting the exceptional quality of his deliverables.\n\nAhmed is professional, detail-oriented, and a valuable asset to any organization seeking excellence in GIS, cartography, and geospatial development.",
    rating: 5,
    tags: ['Esri Dashboards', 'Experience Builder', 'Geospatial Dev'],
  },
  {
    id: 5,
    benchmark: 'REC-05',
    name: 'Mohammed Nasser',
    role: 'GIS Developer, GeoAI Specialist, Geomatics Engineer',
    company: 'Worked together on the same team',
    avatar: 'MN',
    image: PHOTOS + 'mohammed-nasser.webp',
    quote:
      "Having had the opportunity to work closely with Ahmed, it is clear that his expertise in cartography and data analysis is truly exceptional. He consistently produces work of the highest quality, transforming complex information into clear, accurate, and visually compelling maps and reports.\n\nAhmed pays great attention to detail and has a strong ability to ensure accuracy and clarity in every project he handles. His analytical mindset allows him to interpret complex data effectively, while maintaining a high standard of presentation.\n\nAhmed would be an excellent addition to any team, bringing both technical expertise and a commitment to quality. He can be trusted to deliver reliable results and add real value to any project he undertakes.",
    rating: 5,
    tags: ['Cartography', 'Data Analysis', 'GeoAI'],
  },
  {
    id: 6,
    benchmark: 'REC-06',
    name: 'Abderrahim ELOMARI',
    role: 'Senior GIS Analyst | Python Automation Specialist | Cartographer',
    company: 'Worked together on the same team',
    avatar: 'AE',
    image: PHOTOS + 'abderrahim-elomari.webp',
    quote:
      "Me & Ahmed Mohamed Abdelrahim we worked together for over two years, and during that time he demonstrated exceptional professionalism, technical expertise, and dedication.\n\nAhmed is a highly skilled GIS Cartographer (فنان) and Web Developer with a strong ability to deliver high-quality solutions. His technical knowledge, attention to details, and problem-solving skills make him a valuable asset to any team.\n\nHe is motivated, and always willing to take on new challenges while maintaining a positive attitude.\n\nBeyond his technical capabilities, Ahmed is an excellent team player who collaborates effectively with colleagues and contributes to a productive work environment.\n\nHis friendly personality and great sense of humor make working with him both enjoyable and inspiring.\n\nI highly recommend Ahmed to any organization looking for a talented GIS professional and web developer. I am confident that he will make a significant contribution wherever he works, and I wish him continued success in his career.",
    rating: 5,
    tags: ['GIS Automation', 'Cartography', 'Web GIS'],
  },
  {
    id: 7,
    benchmark: 'REC-07',
    name: 'Mohammed Alammaj',
    role: 'Project Manager (GIS & Project Integration) PMP | MPM',
    company: 'Worked together on the same team',
    avatar: 'MA',
    image: PHOTOS + 'mohammed-alammaj.webp',
    quote:
      "I had the pleasure of working directly with Ahmed, and he is genuinely one of the most skilled Cartographers and GIS Web Developers I've collaborated with.\n\nAhmed excels at transforming complex geospatial data into intuitive, high-impact web GIS applications and cartographic designs. His technical precision, strong problem-solving abilities, and deep understanding of geospatial solutions make him an invaluable asset to any technical team.\n\nBeyond his technical brilliance, Ahmed is a dedicated team player who consistently delivers top-tier results. I highly recommend him for any advanced GIS or technical development role.",
    rating: 5,
    tags: ['Project Integration', 'GIS Web Dev', 'Cartography'],
  },
  {
    id: 8,
    benchmark: 'REC-08',
    name: 'Omar Abaza',
    role: 'Senior Urban Planner & GIS Analyst',
    company: 'Worked together on the same team',
    avatar: 'OA',
    image: PHOTOS + 'omar-abaza.webp',
    quote:
      "I highly recommend him as a GIS professional. He has strong technical skills, a creative mindset, and consistently delivers high-quality work. He has a strong ability to transform sets of statistics into outstanding GIS dashboards and insightful visualizations that effectively communicate complex spatial information.\n\nHe is highly detail-oriented, committed to accuracy, and always strives to produce the best possible results. One of his greatest strengths is his passion for continuous learning. He constantly explores new technologies, keeps up with the latest developments in the GIS industry, and applies new ideas to improve his work.\n\nIn addition to his technical expertise, he is a supportive team player who enjoys sharing knowledge and helping those around him grow. His ambition, professionalism, and dedication make him an excellent asset to any team, and I have no doubt he will continue to achieve great success in his career.",
    rating: 5,
    tags: ['GIS Dashboards', 'Spatial Analysis', 'Urban Planning'],
  },
  {
    id: 9,
    benchmark: 'REC-09',
    name: 'Eid Shaban',
    role: 'GIS Data QC | GIS Specialist',
    company: 'Worked together on the same team',
    avatar: 'ES',
    image: PHOTOS + 'eid-shaban.webp',
    quote:
      "I worked with Ahmed for two years, and it was a great experience. He is a skilled Cartographer who pays close attention to detail and always produces high-quality work.\n\nAhmed has a good eye for design and can turn GIS data into clear maps and useful dashboards. He also has good programming skills that help him build GIS applications and improve user experience.\n\nHe is always willing to learn, keeps up with the latest GIS technologies, and enjoys finding creative solutions to challenges. I highly recommend Ahmed to any team looking for a dedicated and talented GIS professional.",
    rating: 5,
    tags: ['GIS Data QC', 'Cartography', 'Dashboards'],
  },
  {
    id: 10,
    benchmark: 'REC-10',
    name: 'Mahmoud Aboelmagd',
    role: 'Urban planner | GIS specialist',
    company: 'Known personally',
    avatar: 'MA',
    image: PHOTOS + 'mahmoud-aboelmagd.webp',
    quote:
      "Although I haven't had the opportunity to work directly with Ahmed, I have had the chance to know him personally.\n\nOne thing that has always stood out to me is his creativity in cartographic design. Ahmed has a remarkable ability to present maps in a clear, professional, and visually engaging way, transforming complex spatial information into products that are both informative and aesthetically appealing. His work reflects not only strong technical skills but also an excellent sense of design and user experience.\n\nBeyond his technical capabilities, Ahmed is respectful, reliable, and passionate about continuous learning. He is always eager to develop his skills, explore new technologies, and contribute positively to those around him.\n\nI truly hope to have the opportunity to work with Ahmed in the future, and I am confident that his creativity, professionalism, and dedication will make him a valuable asset to any organization.",
    rating: 5,
    tags: ['Urban Planning', 'Cartography', 'GIS Specialist'],
  },
];

const AUTO_ADVANCE_MS = 6000; // slightly longer for relaxed reading

export default function Recommendations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(560);
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  // Setup Intersection Observer to detect when the carousel is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardWidth(Math.min(window.innerWidth - 64, 380));
      } else if (window.innerWidth < 1024) {
        setCardWidth(450);
      } else {
        setCardWidth(560);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resetAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
    if (isPaused || !isInView) return;
    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        setExpandedIds({});
        return (prev + 1) % recommendations.length;
      });
    }, AUTO_ADVANCE_MS);
  };

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [currentIndex, isPaused, isInView]);

  const handleManualSelection = (index: number) => {
    setCurrentIndex(index);
    setExpandedIds({});
  };

  const handlePrev = () => {
    handleManualSelection((currentIndex - 1 + recommendations.length) % recommendations.length);
  };

  const handleNext = () => {
    handleManualSelection((currentIndex + 1) % recommendations.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null ||
      touchStartY.current === null ||
      touchEndY.current === null
    ) {
      return;
    }
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;
    const swipeThreshold = 40; // responsive swipe distance

    // Prioritize horizontal swipes and prevent accidental transitions on vertical scrolls
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartX.current = null;
    touchEndX.current = null;
    touchStartY.current = null;
    touchEndY.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id="recommendations"
      className="relative py-16 sm:py-20 lg:py-24 flex flex-col gap-10 scroll-mt-28 overflow-hidden"
    >
      {/* Decorative vector grid overlay in the background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98103_1px,transparent_1px),linear-gradient(to_bottom,#10b98103_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[500px] opacity-[0.15] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18),transparent_70%)] pointer-events-none" />

      {/* Header */}
      <SectionHeader
        titleText="LinkedIn"
        titleAccent="Recommendations"
        accentFontSerif={true}
        subtitle="What People Say"
        description="Recommendations from managers, project leads, and teammates I have worked with, as written on LinkedIn."
        className="relative z-10 px-4 mb-12"
      />

      {/* Carousel */}
      <div 
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
        className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden select-none py-6 sm:py-8"
      >
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />

        <div className="flex justify-start w-full relative">
          <motion.div
            animate={{
              x: `calc(50vw - ${cardWidth / 2}px - ${currentIndex * (cardWidth + 24)}px)`,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 25 }}
            className="flex items-stretch gap-6 w-max pr-6 shrink-0"
          >
            {recommendations.map((item, idx) => {
              const isActive = idx === currentIndex;
              const isExpanded = !!expandedIds[item.id];

              return (
                <motion.div
                  key={item.id}
                  onClick={() => !isActive && handleManualSelection(idx)}
                  animate={{ scale: isActive ? 1 : 0.9, opacity: isActive ? 1 : 0.28 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 25 }}
                  style={{ width: cardWidth }}
                  className={`group shrink-0 relative flex flex-col justify-between bg-neutral-950/70 border rounded-2xl p-5 sm:p-8 min-h-[290px] sm:min-h-[340px] transition-all duration-300 overflow-hidden ${
                    isActive
                      ? 'border-emerald-500/30 hover:border-emerald-500/50 shadow-[0_20px_50px_rgba(16,185,129,0.08)] cursor-default'
                      : 'border-white/[0.05] hover:border-white/20 hover:bg-neutral-900/40 cursor-pointer'
                  }`}
                >
                  {/* Subtle inner radial light leak on the active card */}
                  {isActive && (
                    <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />
                  )}

                  {/* Benchmark plate header */}
                  <div className="flex items-center justify-between relative z-10 mb-5">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[11px] tracking-widest transition-colors duration-300 ${isActive ? 'text-emerald-400' : 'text-emerald-400/60 group-hover:text-emerald-400/85'}`}>
                        {item.benchmark}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star
                           key={i}
                          className={`w-3 h-3 fill-emerald-400/80 text-emerald-400/80 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}
                        />
                      ))}
                    </div>
                  </div>

                  <QuoteText
                    quote={item.quote}
                    isActive={isActive}
                    isExpanded={isExpanded}
                    onToggleExpand={(nextState) => {
                      setExpandedIds(prev => ({ ...prev, [item.id]: nextState }));
                      if (nextState) {
                        setIsPaused(true); // Automatically pause when expanding
                      } else {
                        setIsPaused(false); // Autoplay when click see less
                      }
                    }}
                  />

                  <div className="relative z-10 mt-6">
                    {/* Bearing scale — signature divider */}
                    <div className="flex items-center gap-px mb-5" aria-hidden="true">
                      {[...Array(24)].map((_, i) => (
                        <span
                          key={i}
                          className={`transition-colors duration-500 ${
                            i % 4 === 0 
                              ? isActive ? 'bg-emerald-500/30 h-2.5' : 'bg-white/15 h-2.5'
                              : 'bg-white/5 h-1'
                          } w-px`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-full border overflow-hidden flex items-center justify-center font-mono text-sm font-semibold shrink-0 transition-all duration-300 ${
                        isActive 
                          ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                          : 'bg-white/[0.02] border-white/10 text-white/40 group-hover:border-white/20'
                      }`}>
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          item.avatar
                        )}
                      </div>
                      <div className="flex flex-col min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-sm sm:text-base font-semibold transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/70 group-hover:text-white/90'}`}>
                            {item.name}
                          </span>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-mono font-medium scale-90 origin-left shrink-0">
                            <svg className="w-2.5 h-2.5 text-emerald-400 shrink-0 fill-emerald-400/10" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                              <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            From LinkedIn
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-white/45 mt-1 font-sans leading-relaxed">
                          {item.role}
                        </p>
                        <p className="text-[10px] sm:text-xs text-emerald-400/70 mt-0.5 font-mono">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2 py-0.5 rounded-sm border text-[9px] font-mono uppercase tracking-wide transition-all duration-300 ${
                            isActive
                              ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
                              : 'border-white/5 text-white/30 group-hover:border-white/10 group-hover:text-white/40'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Beautiful, High-fidelity Pagination & Arrow Controls */}
      <div className="flex flex-col items-center gap-6 relative z-10 mt-2">
        <div className="flex items-center gap-5">
          {/* Previous Arrow */}
          <button
            onClick={handlePrev}
            className="p-2 rounded-full border border-white/10 text-white/40 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-neutral-900/50 active:scale-95 transition-all duration-200 cursor-pointer"
            aria-label="Previous recommendation"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {recommendations.map((_, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => handleManualSelection(idx)}
                  className="relative p-1 focus:outline-none cursor-pointer group"
                  aria-label={`Go to recommendation ${idx + 1}`}
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-6 bg-emerald-400'
                        : 'w-1.5 bg-white/20 group-hover:bg-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            onClick={handleNext}
            className="p-2 rounded-full border border-white/10 text-white/40 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-neutral-900/50 active:scale-95 transition-all duration-200 cursor-pointer"
            aria-label="Next recommendation"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Divider */}
          <span className="w-px h-4 bg-white/15" />

          {/* Play/Pause Button */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`p-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center ${
              isPaused 
                ? 'border-emerald-500/30 text-emerald-400 bg-emerald-950/15 shadow-[0_0_8px_rgba(16,185,129,0.15)]' 
                : 'border-white/10 text-white/40 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-neutral-900/50'
            }`}
            title={isPaused ? "Resume auto-advance" : "Pause auto-advance"}
            aria-label={isPaused ? "Resume auto-advance" : "Pause auto-advance"}
          >
            {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
          </button>
        </div>
      </div>
    </section>
  );
}