import { Document, Quiz, Flashcard } from "@/types";

// MOCK DATA - Simulating database content

export const mockDocuments = [
  {
    id: 1,
    title: "Introduction to Biology.pdf",
    type: "PDF",
    uploadDate: new Date("2024-03-10T10:00:00"),
    size: "2.4 MB",
    summary: "This document covers the fundamental concepts of biology, including cell structure, genetics, and evolution. Key topics include mitosis, meiosis, DNA replication, and natural selection.",
  },
  {
    id: 2,
    title: "History of Modern Art Notes",
    type: "Notes",
    uploadDate: new Date("2024-03-12T14:30:00"),
    size: "1.1 MB",
    summary: "Lecture notes focusing on Impressionism and Post-Impressionism. Highlights key artists like Monet, Van Gogh, and Cezanne, discussing their techniques and impact on the art world.",
  },
  {
    id: 3,
    title: "Calculus II Syllabus",
    type: "PDF",
    uploadDate: new Date("2024-03-15T09:15:00"),
    size: "450 KB",
    summary: "Course syllabus for Calculus II. Outlines grading policy, exam dates, and weekly topics including integration techniques, sequences, and series.",
  },
];

export const mockQuizzes: Quiz[] = [
  {
    id: 1,
    topic: "Biology - Cell Structure",
    createdAt: new Date("2024-03-11"),
    score: 85,
    questions: [], // Simplified for list view
  },
  {
    id: 2,
    topic: "Art History - Impressionism",
    createdAt: new Date("2024-03-13"),
    score: null, // Not taken
    questions: [],
  },
];

export const mockFlashcards: Flashcard[] = [
  {
    id: 1,
    deckTitle: "Biology 101",
    front: "What is the powerhouse of the cell?",
    back: "Mitochondria",
    isMastered: true,
  },
  {
    id: 2,
    deckTitle: "Biology 101",
    front: "What is the process by which plants make food?",
    back: "Photosynthesis",
    isMastered: false,
  },
  {
    id: 3,
    deckTitle: "Biology 101",
    front: "What is the basic unit of life?",
    back: "The Cell",
    isMastered: false,
  },
  {
    id: 4,
    deckTitle: "Biology 101",
    front: "Which molecule carries genetic information?",
    back: "DNA (Deoxyribonucleic acid)",
    isMastered: true,
  },
  {
    id: 5,
    deckTitle: "Biology 101",
    front: "What is the largest organ in the human body?",
    back: "The Skin",
    isMastered: false,
  },
];

export const studyProgressData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 3.8 },
  { name: 'Wed', hours: 1.5 },
  { name: 'Thu', hours: 4.2 },
  { name: 'Fri', hours: 3.0 },
  { name: 'Sat', hours: 5.5 },
  { name: 'Sun', hours: 2.0 },
];
