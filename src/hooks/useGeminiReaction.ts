import { getReaction, getSummary } from '../data/reactions';

/**
 * Local reaction system — no API calls needed.
 * Picks curated "Tetey Says" reactions based on the question + answer.
 */
export function useReaction() {
  const generateReaction = (field: string, answer: string): string => {
    return getReaction(field, answer);
  };

  const generateSummary = (): string => {
    return getSummary();
  };

  return { generateReaction, generateSummary };
}
