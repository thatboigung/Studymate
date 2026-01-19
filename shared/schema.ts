import { pgTable, text, serial, timestamp, jsonb, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Although we are using mock data on the frontend, defining schemas here 
// ensures we have consistent types for our mock objects.

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(), // 'PDF', 'Notes', etc.
  uploadDate: timestamp("upload_date").defaultNow(),
  summary: text("summary"), // AI generated summary
  size: text("size"),
});

export const quizzes = pgTable("quizzes", {
  id: serial("id").primaryKey(),
  topic: text("topic").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  score: integer("score"), // Null if not taken
  questions: jsonb("questions").notNull(), // Array of question objects
});

export const flashcards = pgTable("flashcards", {
  id: serial("id").primaryKey(),
  deckTitle: text("deck_title").notNull(),
  front: text("front").notNull(),
  back: text("back").notNull(),
  isMastered: boolean("is_mastered").default(false),
});

// Zod Schemas for Type Inference
export const insertDocumentSchema = createInsertSchema(documents).omit({ id: true, uploadDate: true });
export const insertQuizSchema = createInsertSchema(quizzes).omit({ id: true, createdAt: true });
export const insertFlashcardSchema = createInsertSchema(flashcards).omit({ id: true });

// Types
export type Document = typeof documents.$inferSelect;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;

export type Quiz = typeof quizzes.$inferSelect;
export type InsertQuiz = z.infer<typeof insertQuizSchema>;

export type Flashcard = typeof flashcards.$inferSelect;
export type InsertFlashcard = z.infer<typeof insertFlashcardSchema>;

// Mock Data Types (to be used by frontend)
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // Index
}
