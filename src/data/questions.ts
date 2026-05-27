export interface Option {
  label: string;
  image?: string;
  joke: boolean;
}

export interface Question {
  id: number;
  question: string;
  field: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Saan Tayo Manonood ng Movie?",
    field: "mall",
    options: [
      { label: "SM Mega", joke: false },
      { label: "Estancia", joke: false },
      { label: "Ayala Malls Feliz", joke: false },
      { label: "Dito na lng samen?", joke: true },
    ],
  },
  {
    id: 2,
    question: "Where do we eat?",
    field: "food",
    options: [
      { label: "Jollibee 🍗", joke: false },
      { label: "Sumoniku", joke: false },
      { label: "Italiannis", joke: false },
      { label: "ikaw man lilibre kaya u can decide", joke: true },
    ],
  },
  {
    id: 3,
    question: "Ilao Ilao after or something new?",
    field: "dessert",
    options: [
      { label: "Yes to Ilao Ilao 🍦", joke: false },
      { label: "No, Ibang kutkutin", joke: false },
      { label: "We get Sanum", joke: false },
      { label: "We get Ilao Ilao then another desert", joke: true },
    ],
  },
  {
    id: 4,
    question: "Before we eat or after we eat?",
    field: "time",
    options: [
      { label: "Before we eat", joke: false },
      { label: "After we eat", joke: false },
      { label: "Or u dedide Whachuwant?", joke: true },
    ],
  },
  {
    id: 5,
    question: "We get snacks?",
    field: "snacks",
    options: [
      { label: "Popcorn (Smart Foods)", joke: false },
      { label: "Chips", joke: false },
      { label: "Both?", joke: false },
      { label: "Or We get madaming Food", joke: true },
    ],
  },
];
