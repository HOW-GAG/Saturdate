import { motion, AnimatePresence } from "motion/react";
import { Loader2 } from "lucide-react";
import AnimatedButton from "./AnimatedButton";

interface ReactionOverlayProps {
  isOpen: boolean;
  text: string | null;
  loading: boolean;
  onNext: () => void;
}

export default function ReactionOverlay({
  isOpen,
  text,
  loading,
  onNext,
}: ReactionOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink z-40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%", scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: "100%", scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-white/40 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] rounded-t-3xl p-6 md:p-10 max-w-2xl mx-auto flex flex-col items-center pb-12 min-h-[40vh]"
          >
            <div className="w-16 h-1.5 bg-ink/10 rounded-full mb-8 shadow-inner" />

            <div className="flex-1 flex flex-col w-full justify-center">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-ink/60">
                  <Loader2 className="w-8 h-8 animate-spin text-accent" />
                  <p className="font-sans text-[10px] uppercase font-bold tracking-[0.2em]">
                    Thinking...
                  </p>
                </div>
              ) : (
                <div className="bg-accent/10 p-6 md:p-8 rounded-2xl border-l-4 border-accent relative w-full m-auto mt-4 mb-4">
                  <span className="absolute -top-3 left-6 bg-accent text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Tetey Says
                  </span>
                  <p className="text-xl md:text-2xl block italic font-medium leading-relaxed pr-2 text-ink/90 font-serif">
                    "Okay! Good Job!"
                  </p>
                </div>
              )}
            </div>

            <AnimatedButton
              disabled={loading}
              onClick={onNext}
              className={`mt-4 px-10 py-4 md:py-5 rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.2em] shadow-[0_8px_20px_rgba(28,28,30,0.2)] transition-all flex items-center justify-center gap-2 ${
                loading
                  ? "bg-ink/50 text-white cursor-not-allowed"
                  : "bg-ink text-white hover:bg-ink/90 active:bg-ink/80 hover:shadow-[0_12px_24px_rgba(28,28,30,0.3)] hover:-translate-y-1"
              }`}
            >
              Continue <span className="text-sm">→</span>
            </AnimatedButton>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
