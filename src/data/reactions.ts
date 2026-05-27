/**
 * Curated "Tetey Says" reactions for each question + answer combo.
 * Multiple options per answer so it feels fresh on repeat visits.
 */

type ReactionMap = Record<string, Record<string, string[]>>;

// Reactions keyed by question field → answer label
export const reactions: ReactionMap = {
  mall: {
    "SM Mega": [
      "SM Mega?? Sige ba, malakad tayo sa pinaka-malaking mall! 🏬",
      "Classic choice! Ready na ang paa ko for SM Mega marathon walk 😤",
      "SM Mega supremacy talaga! Let's goooo! 🔥",
    ],
    "Estancia": [
      "Estancia vibes!! Tahimik lang, chill lang, bet ko 'yan ✨",
      "Uy Estancia! Sosyal naman natin, love it 💅",
      "Estancia it is! Less crowd, more us — perfect 🤍",
    ],
    "Ayala Malls Feliz": [
      "Feliz!! Ang ganda dun grabe, good taste ka talaga 🌿",
      "Ayala Feliz? Sige sige, dun tayo mag-pa-aesthetic 📸",
      "Nice pick! Feliz has that cozy Saturday energy ☕",
    ],
    "Dito na lng samen?": [
      "HAHAHA sige dito na lang?? Movie marathon na lang? 😂",
      "Ay grabe, Netflix and chill yarn?? Charot! 😏",
      "Home theater arc unlocked! Popcorn ko na lang daw 🍿😆",
    ],
  },
  food: {
    "Jollibee 🍗": [
      "Jollibee supremacy!! Chickenjoy is always the answer 🍗❤️",
      "JOLLIBEE TAYO?? Sana all masarap ang date food 😋",
      "Solid!! Nothing beats Chickenjoy before a movie 🐝",
    ],
    "Sumoniku": [
      "Sumoniku?? Uy fancy! May pang-ramen date tayo ah 🍜",
      "Ramen date hits different talaga! Good pick babe 🥢",
      "Sumoniku!! Warm soup before the movie — cozy vibes 🍜✨",
    ],
    "Italiannis": [
      "Italiannis! Pasta date tayo?? Sige na nga, romantic naman 🍝",
      "Ooh Italian food! Feeling Europeo tayo ah 🇮🇹",
      "Italiannis talaga? Classy naman! Love it 🫶",
    ],
    "ikaw man lilibre kaya u can decide": [
      "HAHAHA OO NGA 'NO! Ako naman bahala... sige na 😂💸",
      "Ay grabe, power move! Sige bahala na si Tetey 🫡😂",
      "Lilibre ko naman pala 'no?? Teka lang magpa-sweldo muna 😆",
    ],
  },
  dessert: {
    "Yes to Ilao Ilao 🍦": [
      "ILAO ILAO SUPREMACY!! The best frozen yogurt, walang tatalo 🍦",
      "Yesss Ilao Ilao! Alam mo talaga gusto ko 'yan 😍",
      "Ilao Ilao it is! Extra toppings ha, don't be shy 🍓",
    ],
    "No, Ibang kutkutin": [
      "Iba naman?? Sige explore tayo! Adventurous era 🔍",
      "Ooh plot twist! Sige hanap tayo ng bagong dessert spot 🧁",
      "Trying something new, I like it! Surprise me nalang 🫣",
    ],
    "We get Sanum": [
      "Sanum!! Healthy-healthy vibes ito ah, bet ko 🥤🌿",
      "Ooh Sanum! Refreshing choice! Para balanced tayo 🍃",
      "Sanum after a movie?? Perfect combo honestly ✨",
    ],
    "We get Ilao Ilao then another desert": [
      "DOUBLE DESSERT?? Grabe ambisyoso pero I support!! 🍦🧁",
      "HAHAHA dalawa pa! Sige ba, diet starts Monday naman 😂",
      "Both?? Gutom mode activated! I love the energy 🔥😋",
    ],
  },
  time: {
    "Before we eat": [
      "Movie first! Para excited tayo kumain after, smart! 🎬",
      "Before eating — good call! Mas focused sa movie 'pag di pa busog 😌",
      "Sige movie muna! Tapos celebration dinner after 🍽️✨",
    ],
    "After we eat": [
      "Kain muna!! Full tummy = happy movie experience 🥰",
      "After eating — busog mode sa sinehan! Wag ka lang makatulog ha 😴😂",
      "Food first talaga? Relatable naman! Gutom tayo palagi eh 😋",
    ],
    "Or u dedide Whachuwant?": [
      "HAHAHA pasa mo sakin?? Sige bahala na si Tetey ulit 😂🫡",
      "Ayaw mo mag-decide?? Sige sige, ako na bahala 😤💕",
      "Pa-mysterious ka pa!! Sige I gotchu, babe 😏",
    ],
  },
  snacks: {
    "Popcorn (Smart Foods)": [
      "Smart Foods popcorn!! THE classic movie snack, no debate 🍿",
      "Popcorn lang talaga! Simple pero masarap — like us 😂🍿",
      "Smart Foods!! Okay solid, walang sisihan 🤝",
    ],
    "Chips": [
      "Chips tayo! Sige any flavor ba or choosy ka? 😂",
      "Chips sa sinehan?? Medyo maingay pero sige supportive naman ako 😆",
      "Chips gang!! As long as may dip, bet ko 'yan 🫶",
    ],
    "Both?": [
      "BOTH?? Grabe gutomon! But honestly same, let's go 😂🍿",
      "Popcorn AND chips?? Snack royalty tayo ah 👑",
      "Why choose one di ba?? This is the correct answer ✅",
    ],
    "Or We get madaming Food": [
      "MADAMING FOOD?? HAHAHA date ba 'to o buffet?? 😂🍕",
      "Grabe ang dami mong gustong kainin!! Sige support system ako 🫡😂",
      "Food haul sa sinehan?? Love the commitment tbh 🔥😋",
    ],
  },
};

// Summary messages for the final page — picks one randomly
export const summaryMessages: string[] = [
  "Ayun na! Locked in na ang Saturdate natin, babe! Walang bawian ha — see you, I'm so excited!! 💖🎬",
  "Grabe naman 'tong plan natin — parang may producer! Can't wait for Saturday, babe! Let's gooo 🍿💕",
  "Ayan, set na set! Saturday na Saturday na talaga ha. Excited na 'ko makita ka at manuod together! 🎬✨",
  "The perfect Saturdate plan doesn't exi— oh wait, it does! See you Saturday, babe! Bring good vibes (and your wallet charot) 😂💌",
  "All planned out! Walang bahala na si Batman dito — may itinerary na tayo! Saturday, here we come! 🥰🍿",
  "Finalized na!! I can already picture it — us, the movie, the food, the chaos. Best date ever incoming 🔥💕",
];

/**
 * Pick a random reaction for a given question field + chosen answer.
 * Falls back gracefully if no match is found.
 */
export function getReaction(field: string, answer: string): string {
  const fieldReactions = reactions[field];
  if (!fieldReactions) {
    return "Solid pick! Love the energy 🔥";
  }
  const answerReactions = fieldReactions[answer];
  if (!answerReactions || answerReactions.length === 0) {
    return "Nice choice!! Bet ko 'yan, let's gooo ✨";
  }
  return answerReactions[Math.floor(Math.random() * answerReactions.length)];
}

/**
 * Pick a random summary message for the final page.
 */
export function getSummary(): string {
  return summaryMessages[Math.floor(Math.random() * summaryMessages.length)];
}
