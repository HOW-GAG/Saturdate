import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import IntroPage from "./components/IntroPage";
import QuestionStep from "./components/QuestionStep";
import ReactionOverlay from "./components/ReactionOverlay";
import FinalPage from "./components/FinalPage";
import { questions } from "./data/questions";
import { useGeminiReaction } from "./hooks/useGeminiReaction";

type StepIndex = -1 | 0 | 1 | 2 | 3 | 4 | 5;

function FloatingDecorations() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[10%] text-4xl opacity-30 select-none drop-shadow-sm"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-[20%] right-[15%] text-5xl opacity-20 select-none drop-shadow-sm"
      >
        🍿
      </motion.div>
      <motion.div
        animate={{ y: [0, -40, 0], rotate: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-[20%] left-[20%] text-6xl opacity-10 blur-[1px] select-none"
      >
        🎬
      </motion.div>
      <motion.div
        animate={{ y: [0, 25, 0], rotate: [0, -15, 0], scale: [1, 1.2, 1] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute bottom-[10%] right-[10%] text-5xl opacity-40 select-none drop-shadow-sm"
      >
        💌
      </motion.div>

      {/* Soft gradient orbs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -right-[10%] w-[50vw] h-[50vw] bg-accent/20 rounded-full blur-[80px] mix-blend-multiply"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] bg-highlight/20 rounded-full blur-[100px] mix-blend-multiply"
      />
    </div>
  );
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<StepIndex>(-1);
  const [choices, setChoices] = useState<Record<string, string>>({});

  // Reaction state
  const [showReaction, setShowReaction] = useState(false);
  const [reactionText, setReactionText] = useState<string | null>(null);
  const { generateReaction, generateSummary, loading } = useGeminiReaction();

  // Final summary state
  const [finalSummary, setFinalSummary] = useState<string | null>(null);

  const handleStart = () => {
    setCurrentStep(0);
  };

  const handleAnswer = async (answer: string) => {
    const activeQuestion = questions[currentStep as number];
    if (!activeQuestion) return;

    const newChoices = { ...choices, [activeQuestion.field]: answer };
    setChoices(newChoices);

    setShowReaction(true);
    const reaction = await generateReaction(activeQuestion.question, answer);
    setReactionText(reaction);
  };

  const handleNextStep = () => {
    setShowReaction(false);
    setReactionText(null);
    setCurrentStep((prev) => (prev + 1) as StepIndex);
  };

  useEffect(() => {
    if (currentStep === 5 && !finalSummary) {
      // Trigger summary generation when entering final step
      generateSummary(choices).then(setFinalSummary);
    }
  }, [currentStep, choices, finalSummary, generateSummary]);

  return (
    <main className="min-h-screen relative overflow-hidden bg-[var(--color-canvas)]">
      <FloatingDecorations />

      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait">
          {currentStep === -1 && (
            <IntroPage key="intro" onStart={handleStart} />
          )}

          {currentStep >= 0 && currentStep < questions.length && (
            <QuestionStep
              key={`step-${currentStep}`}
              question={questions[currentStep]}
              onAnswerSelected={handleAnswer}
            />
          )}

          {currentStep === questions.length && (
            <FinalPage
              key="final"
              choices={choices as any}
              summaryMessage={finalSummary}
            />
          )}
        </AnimatePresence>
      </div>

      <ReactionOverlay
        isOpen={showReaction}
        text={reactionText}
        loading={loading}
        onNext={handleNextStep}
      />
    </main>
  );
}
