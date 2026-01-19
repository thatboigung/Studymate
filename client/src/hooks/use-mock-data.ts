import { useState, useEffect } from "react";
import { mockDocuments, mockQuizzes, mockFlashcards, studyProgressData } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { Document, Quiz } from "@/types";

// This hook simulates API interaction for the frontend prototype
export function useMockData() {
  const [documents, setDocuments] = useState(mockDocuments);
  const [quizzes, setQuizzes] = useState(mockQuizzes);
  const [flashcards, setFlashcards] = useState(mockFlashcards);
  const { toast } = useToast();

  const addDocument = async (file: File) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newDoc = {
      id: documents.length + 1,
      title: file.name,
      type: file.type.includes("pdf") ? "PDF" : "Document",
      uploadDate: new Date(),
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      summary: "Analyzing content... A summary will be generated shortly based on the contents of your uploaded file.",
    };
    
    setDocuments([newDoc, ...documents]);
    return newDoc;
  };

  const createQuiz = async (topic: string) => {
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const newQuiz: Quiz = {
      id: quizzes.length + 1,
      topic: topic,
      createdAt: new Date(),
      score: null,
      questions: [
        {
          id: 1,
          text: `What is a key concept in ${topic}?`,
          options: ["Option A", "Option B", "Option C", "Option D"],
          correctAnswer: 0
        },
        {
          id: 2,
          text: "Which of the following is NOT true?",
          options: ["Fact 1", "Fact 2", "False Statement", "Fact 3"],
          correctAnswer: 2
        },
        {
          id: 3,
          text: "Who is considered the father of this field?",
          options: ["Person A", "Person B", "Person C", "Person D"],
          correctAnswer: 1
        },
        {
          id: 4,
          text: "When did this event primarily occur?",
          options: ["18th Century", "19th Century", "20th Century", "21st Century"],
          correctAnswer: 1
        },
        {
          id: 5,
          text: "What is the primary function of this concept?",
          options: ["Function X", "Function Y", "Function Z", "None of the above"],
          correctAnswer: 0
        }
      ]
    };
    
    setQuizzes([newQuiz, ...quizzes]);
    return newQuiz;
  };

  return {
    documents,
    quizzes,
    flashcards,
    studyProgressData,
    addDocument,
    createQuiz,
  };
}
