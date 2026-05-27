import React, { useRef } from "react";
import { motion } from "motion/react";
import html2canvas from "html2canvas";
import confetti from "canvas-confetti";
import ItineraryCard from "./ItineraryCard";
import Countdown from "./Countdown";
import AnimatedButton from "./AnimatedButton";
import { Download, Loader2 } from "lucide-react";

interface FinalPageProps {
  key?: React.Key;
  choices: {
    mall: string;
    food: string;
    dessert: string;
    time: string;
    snacks: string;
  };
  summaryMessage: string | null;
}

export default function FinalPage({ choices, summaryMessage }: FinalPageProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F2A7A0", "#D4A853", "#F4ECE1", "#1C1C1E"],
    });
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "Bby's-saturday-ticket.png";
      link.href = dataUrl;
      link.click();
      triggerConfetti();
    } catch (err) {
      console.error("Failed to save itinerary:", err);
      alert("Oops! Could not save the image.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center min-h-screen py-16 px-4 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <span className="font-serif italic text-sm md:text-base tracking-widest text-highlight mb-4 block uppercase">
          THE SATURDATE
        </span>
        <h1 className="font-serif text-5xl md:text-6xl text-ink leading-[0.9] tracking-tight">
          It's Decided Bruh!
        </h1>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0, rotate: -2 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
        className="w-full flex justify-center perspective-[1000px]"
      >
        <motion.div
          whileHover={{ rotate: 1, scale: 1.02, y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <ItineraryCard ref={cardRef} choices={choices} />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring" }}
        className="mt-8 items-center justify-center flex"
      >
        <AnimatedButton
          className="flex items-center justify-center gap-3 px-8 py-4 bg-ink text-white rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_8px_20px_rgba(28,28,30,0.2)] hover:shadow-[0_12px_24px_rgba(28,28,30,0.3)] hover:-translate-y-1 transition-all active:scale-95"
          onClick={handleDownload}
        >
          <Download size={16} />
          Save ticket
        </AnimatedButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-16 w-full max-w-2xl text-center bg-white/70 backdrop-blur-xl p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.05)] rounded-2xl border border-white/40 relative mx-auto"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white shadow-sm border border-ink/5 rounded-full w-12 h-12 flex items-center justify-center">
          <span className="text-2xl pt-1">💌</span>
        </div>
        {summaryMessage ? (
          <p className="font-serif text-xl md:text-2xl text-ink/80 leading-relaxed italic mt-4">
            "{summaryMessage}"
          </p>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-ink/50 mt-4">
            <Loader2 className="w-6 h-6 animate-spin mb-4" />
            <p className="font-sans text-[10px] uppercase tracking-widest font-bold">
              Writing a sweet note...
            </p>
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-16 pt-8 border-t border-ink/10 w-full"
      >
        <div className="flex justify-center items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-accent"></div>
          <span className="font-sans text-[11px] uppercase font-bold tracking-[0.2em] opacity-40 italic">
            The clock is ticking
          </span>
        </div>
        <Countdown />
      </motion.div>
    </motion.div>
  );
}
