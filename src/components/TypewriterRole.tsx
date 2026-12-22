import { motion } from 'motion/react';

interface TypewriterRoleProps {
  text: string;
  key?: any;
}

export function TypewriterRole({ text }: TypewriterRoleProps) {
  // Split text into words, then split words into characters
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.035, // sleek fast-typing rhythm
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.25,
      }
    }
  };

  const characterVariants = {
    hidden: { 
      opacity: 0, 
      y: 6, 
      filter: 'blur(3px)' 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150,
      }
    },
  };

  return (
    <motion.div 
      className="inline-flex items-center justify-center flex-wrap px-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <span className="font-space text-[11px] min-[380px]:text-xs sm:text-base md:text-xl lg:text-2xl font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-white text-center flex flex-wrap justify-center items-center gap-y-1">
        {words.map((word, wIdx) => (
          <span 
            key={`word-${wIdx}`} 
            className="inline-flex whitespace-nowrap" 
            style={{ marginRight: wIdx < words.length - 1 ? "0.35em" : "0px" }}
          >
            {word.split("").map((char, cIdx) => (
              <motion.span
                key={`char-${wIdx}-${cIdx}`}
                variants={characterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
      {/* Sleek, pulsing terminal cursor */}
      <motion.span 
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 1.0, ease: "easeInOut" }}
        className="w-[2.5px] h-[1.1em] sm:h-[1.25em] bg-emerald-400 ml-1.5 sm:ml-2 shadow-[0_0_8px_rgba(16,185,129,0.7)] self-center inline-block"
      />
    </motion.div>
  );
}
