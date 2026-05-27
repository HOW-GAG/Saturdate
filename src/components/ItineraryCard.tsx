import { forwardRef } from "react";

interface ItineraryCardProps {
  choices: {
    mall: string;
    food: string;
    dessert: string;
    time: string;
    snacks: string;
  };
}

const ItineraryCard = forwardRef<HTMLDivElement, ItineraryCardProps>(
  ({ choices }, ref) => {
    return (
      <div
        ref={ref}
        className="w-full max-w-[340px] bg-[#ffffff] p-8 shadow-2xl relative border border-[#1c1c1e0d] rounded-sm mx-auto my-8"
      >
        {/* Ticket Notch Effect */}
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FDFAF6] rounded-full border-r border-[#1c1c1e0d]"></div>
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FDFAF6] rounded-full border-l border-[#1c1c1e0d]"></div>

        <div className="text-center border-b border-dashed border-[#1c1c1e33] pb-4 mb-6">
          <p className="font-serif text-3xl italic text-[#1c1c1e]">
            My bby's Ticket
          </p>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 mt-1 text-[#1c1c1e]">
            ADMIT ONE: COLONY 🎬
          </p>
        </div>

        <ul className="space-y-4 font-sans text-sm text-[#1c1c1e] mb-6">
          <li className="flex justify-between items-center gap-4">
            <span className="opacity-50 text-[11px] uppercase font-bold tracking-wider">
              📍 Mall
            </span>
            <span className="font-medium text-right">
              {choices.mall || "TBD"}
            </span>
          </li>
          <li className="flex justify-between items-center gap-4">
            <span className="opacity-50 text-[11px] uppercase font-bold tracking-wider">
              🍽️ Food
            </span>
            <span className="font-medium text-right">
              {choices.food || "TBD"}
            </span>
          </li>
          <li className="flex justify-between items-center gap-4">
            <span className="opacity-50 text-[11px] uppercase font-bold tracking-wider">
              🍦 Dessert
            </span>
            <span className="font-medium text-[#f2a7a0] text-right">
              {choices.dessert || "TBD"}
            </span>
          </li>
          <li className="flex justify-between items-center gap-4">
            <span className="opacity-50 text-[11px] uppercase font-bold tracking-wider">
              ⏳ Movie
            </span>
            <span className="font-medium text-right">
              {choices.time || "TBD"}
            </span>
          </li>
          <li className="flex justify-between items-center gap-4">
            <span className="opacity-50 text-[11px] uppercase font-bold tracking-wider">
              🍿 Snacks
            </span>
            <span className="font-medium text-right">
              {choices.snacks || "TBD"}
            </span>
          </li>
        </ul>

        <div className="mt-8 pt-6 border-t border-[#1c1c1e1a] flex justify-center">
          <div className="bg-[#1c1c1e] h-10 w-full flex items-center justify-center rounded-sm">
            <span className="text-[#ffffff] text-[10px] tracking-[0.4em] font-bold uppercase">
              RESERVED
            </span>
          </div>
        </div>
      </div>
    );
  },
);

ItineraryCard.displayName = "ItineraryCard";

export default ItineraryCard;
