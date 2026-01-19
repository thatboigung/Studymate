import { db } from "./db";
import {
  documents, quizzes, flashcards,
  type InsertDocument, type InsertQuiz, type InsertFlashcard
} from "@shared/schema";

export interface IStorage {
  // We keep these simple as the frontend is mostly mocking data
  // but good to have the structure ready
  getDocuments(): Promise<any[]>;
  createDocument(doc: InsertDocument): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getDocuments() {
    return await db.select().from(documents);
  }

  async createDocument(doc: InsertDocument) {
    return await db.insert(documents).values(doc).returning();
  }
}

export const storage = new DatabaseStorage();
