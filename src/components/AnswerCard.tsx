import React from "react";
import { motion } from "motion/react";
import { Option } from "../data/questions";

interface AnswerCardProps {
  key?: React.Key;
  option: Option;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function AnswerCard({
  option,
  index,
  isSelected,
  onClick,
}: AnswerCardProps) {
  const optionLetter = String.fromCharCode(65 + index);

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -4, rotate: index % 2 === 0 ? 1 : -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative w-full h-full min-h-[160px] md:min-h-[180px] p-6 md:p-8 border-2 rounded-[24px] transition-all duration-300 flex flex-col justify-center gap-3 group cursor-pointer text-left overflow-hidden ${
        isSelected
          ? "border-ink bg-ink text-white shadow-[0_8px_30px_rgba(28,28,30,0.2)]"
          : option.joke
            ? "border-dashed border-ink/30 opacity-70 hover:opacity-100 hover:border-accent hover:bg-white bg-white/50 backdrop-blur-sm"
            : "border-ink/10 hover:border-highlight hover:shadow-[0_12px_30px_rgba(212,168,83,0.15)] bg-white/80 backdrop-blur-sm"
      }`}
    >
      {isSelected && (
        <motion.div
          layoutId="card-highlight"
          className="absolute inset-0 bg-white/5 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
      <span
        className={`text-[10px] uppercase font-bold tracking-widest transition-colors ${isSelected ? "opacity-70 text-white" : "opacity-50 text-ink/70"}`}
      >
        Option {optionLetter}
      </span>
      <span className="text-xl md:text-2xl font-serif italic z-10 transition-colors">
        {option.label}
      </span>
    </motion.button>
  );
}
