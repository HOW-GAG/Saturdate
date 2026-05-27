import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import AnimatedButton from "./AnimatedButton";

interface IntroPageProps {
  key?: React.Key;
  onStart: () => void;
}

export default function IntroPage({ onStart }: IntroPageProps) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = () => {
    if (!containerRef.current) return;

    // Limits for random position (roughly inside the screen padding)
    const maxX = Math.max(50, Math.min(window.innerWidth / 2 - 80, 200));
    const maxY = Math.max(50, Math.min(window.innerHeight / 2 - 80, 200));
    const minX = -maxX;
    const minY = -maxY;

    let randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    let randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

    // Ensure it moves a decent amount away from its current position so it doesn't just jiggle over the mouse
    if (Math.abs(randomX - noPos.x) < 80)
      randomX = randomX > 0 ? randomX - 80 : randomX + 80;
    if (Math.abs(randomY - noPos.y) < 80)
      randomY = randomY > 0 ? randomY - 80 : randomY + 80;

    // constrain to max and min
    randomX = Math.max(minX, Math.min(maxX, randomX));
    randomY = Math.max(minY, Math.min(maxY, randomY));

    setNoPos({ x: randomX, y: randomY });

    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[80vh] p-4 text-center max-w-3xl mx-auto"
      ref={containerRef}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-serif italic text-sm md:text-base tracking-[0.3em] text-highlight mb-6 block uppercase whitespace-nowrap"
      >
        THE PLAN
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.2,
          type: "spring",
          stiffness: 100,
        }}
        className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 text-ink leading-[0.9] tracking-tight"
      >
        Are you gonna libre Tetey <br className="hidden md:block" />
        <span className="text-accent italic">this coming Saturday?</span> 🎬
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-4 text-xs md:text-sm text-ink/40 font-medium tracking-[0.2em] uppercase italic mb-12 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-ink/5"
      >
        "Colony is calling. Answer carefully."
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-6 relative w-full max-w-sm justify-center mx-auto"
      >
        <AnimatedButton
          onClick={onStart}
          className="px-10 py-5 bg-ink text-white rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_8px_20px_rgba(28,28,30,0.2)] hover:shadow-[0_12px_24px_rgba(28,28,30,0.3)] hover:-translate-y-1 transition-all duration-300 z-10 whitespace-nowrap active:scale-95"
        >
          Yes, I will ✨
        </AnimatedButton>

        <motion.button
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          onHoverStart={moveNoButton}
          onClick={(e) => {
            e.preventDefault();
            moveNoButton();
          }}
          className="px-10 py-5 bg-white/80 backdrop-blur-md border border-ink/10 text-ink/60 rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.2em] shadow-sm relative z-20 hover:border-accent hover:text-accent hover:bg-white transition-all whitespace-nowrap"
        >
          No way 🙅
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -top-14 left-1/2 -translate-x-1/2 bg-accent text-white px-5 py-2.5 rounded-xl text-[10px] font-bold shadow-xl pointer-events-none tracking-widest uppercase backdrop-blur-md"
            >
              lol nope
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-custom border-t-accent"
                style={{
                  borderWidth: "8px 8px 0 8px",
                  borderStyle: "solid",
                  borderLeftColor: "transparent",
                  borderRightColor: "transparent",
                  borderBottomColor: "transparent",
                }}
              />
            </motion.div>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
