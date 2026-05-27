import React, { useState } from "react";
import { motion } from "motion/react";
import { Question } from "../data/questions";
import AnswerCard from "./AnswerCard";

interface QuestionStepProps {
  key?: React.Key;
  question: Question;
  onAnswerSelected: (answer: string) => void;
}

export default function QuestionStep({
  question,
  onAnswerSelected,
}: QuestionStepProps) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const handleSelect = (label: string) => {
    setSelectedLabel(label);
    // Slight delay before proceeding to show selection animation
    setTimeout(() => {
      onAnswerSelected(label);
    }, 400);
  };

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-2xl mx-auto p-4 md:p-10"
    >
      <div className="mb-12 w-full text-left">
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif text-xl md:text-3xl text-highlight italic mb-4 block"
        >
          Step {question.id} —
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-serif leading-[0.9] tracking-tight mb-8 text-ink"
        >
          <span
            dangerouslySetInnerHTML={{
              __html: question.question.replace(
                "?",
                '<span class="text-accent">?</span>',
              ),
            }}
          />
        </motion.h2>
      </div>

      <motion.div
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 },
          },
        }}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-2 w-full"
      >
        {question.options.map((option, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="h-full"
          >
            <AnswerCard
              index={index}
              option={option}
              isSelected={selectedLabel === option.label}
              onClick={() => handleSelect(option.label)}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
