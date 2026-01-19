// Frontend-only type definitions (no database dependencies)

export interface Document {
  id: number;
  title: string;
  type: string; // 'PDF', 'Notes', etc.
  uploadDate: Date;
  summary?: string; // AI generated summary
  size?: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: number;
  topic: string;
  createdAt: Date;
  score: number | null; // Null if not taken
  questions: Question[];
}

export interface Flashcard {
  id: number;
  deckTitle: string;
  front: string;
  back: string;
  isMastered?: boolean;
}
