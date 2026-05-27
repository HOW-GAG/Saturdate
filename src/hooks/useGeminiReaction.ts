import { useState } from 'react';

export function useGeminiReaction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateReaction = async (question: string, answer: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/reaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer }),
      });
      if (!res.ok) throw new Error('Failed to fetch reaction');
      const data = await res.json();
      return data.text;
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      return "Oki doki! Ayan napili mo ah. 👀"; // Fallback reaction
    } finally {
      setLoading(false);
    }
  };

  const generateSummary = async (choices: Record<string, string>) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(choices),
      });
      if (!res.ok) throw new Error('Failed to fetch summary');
      const data = await res.json();
      return data.text;
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      return "See you on Saturday! Me Excited for our Saturdate! 💖"; // Fallback summary
    } finally {
      setLoading(false);
    }
  };

  return { generateReaction, generateSummary, loading, error };
}
