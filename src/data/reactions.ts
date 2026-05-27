/**
 * Single "Tetey Says" reaction — always the same.
 */
export function getReaction(_field: string, _answer: string): string {
  return "Okay! Good Job!";
}

// Summary messages for the final page
export const summaryMessages: string[] = [
  "See you on Saturday! Me Excited for our Saturdate! 💖",
];

/**
 * Pick a random summary message for the final page.
 */
export function getSummary(): string {
  return summaryMessages[Math.floor(Math.random() * summaryMessages.length)];
}
