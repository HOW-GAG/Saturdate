/**
 * Single "Tetey Says" reaction — always the same.
 */
export function getReaction(_field: string, _answer: string): string {
  return "Okay! Good Job!";
}

// Summary messages for the final page
export const summaryMessages: string[] = [
  "Ayun na! Locked in na ang Saturdate natin, babe! Walang bawian ha — see you, I'm so excited!! 💖🎬",
  "Grabe naman 'tong plan natin — parang may producer! Can't wait for Saturday, babe! Let's gooo 🍿💕",
  "Ayan, set na set! Saturday na Saturday na talaga ha. Excited na 'ko makita ka at manuod together! 🎬✨",
  "The perfect Saturdate plan doesn't exi— oh wait, it does! See you Saturday, babe! Bring good vibes (and your wallet charot) 😂💌",
  "All planned out! Walang bahala na si Batman dito — may itinerary na tayo! Saturday, here we come! 🥰🍿",
  "Finalized na!! I can already picture it — us, the movie, the food, the chaos. Best date ever incoming 🔥💕",
];

/**
 * Pick a random summary message for the final page.
 */
export function getSummary(): string {
  return summaryMessages[Math.floor(Math.random() * summaryMessages.length)];
}
