import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target is next Saturday.
    const now = new Date();
    const target = new Date();
    target.setHours(12, 0, 0, 0); // Target 12:00 PM

    // Calculate days until next Saturday (6)
    let daysUntilSaturday = 6 - now.getDay();
    if (daysUntilSaturday <= 0) {
      if (now.getDay() === 6 && now.getHours() >= 12) {
        daysUntilSaturday = 7;
      } else {
        daysUntilSaturday = 0;
      }
    }

    target.setDate(now.getDate() + daysUntilSaturday);

    const interval = setInterval(() => {
      const currentTime = new Date().getTime();
      const difference = target.getTime() - currentTime;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const FlipDigit = ({
    value,
    label,
    highlight = false,
  }: {
    value: number;
    label: string;
    highlight?: boolean;
  }) => (
    <div
      className={`flex flex-col items-center ${highlight ? "text-accent" : "text-ink"}`}
    >
      <div className="h-10 md:h-12 flex items-center justify-center overflow-hidden mb-1">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-serif font-bold text-4xl md:text-5xl leading-none"
          >
            {value.toString().padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        className={`font-sans text-[9px] uppercase font-bold tracking-[0.1em] ${highlight ? "opacity-60" : "opacity-40"}`}
      >
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center items-center gap-8 md:gap-12 mt-2">
      <FlipDigit value={timeLeft.days} label="Days" />
      <FlipDigit value={timeLeft.hours} label="Hours" />
      <FlipDigit value={timeLeft.minutes} label="Mins" />
      <FlipDigit value={timeLeft.seconds} label="Secs" highlight={true} />
    </div>
  );
}
