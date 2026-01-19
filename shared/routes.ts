import { z } from 'zod';
import { insertDocumentSchema, insertQuizSchema, insertFlashcardSchema } from './schema';

export const api = {
  // Even for a frontend-only prototype, these route definitions help structure the 'mock' API calls
  documents: {
    list: {
      method: 'GET' as const,
      path: '/api/documents',
      responses: {
        200: z.array(z.any()), // Using z.any() for flexibility with mock data
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/documents',
      input: insertDocumentSchema,
      responses: {
        201: z.any(),
      },
    },
  },
  quizzes: {
    list: {
      method: 'GET' as const,
      path: '/api/quizzes',
      responses: {
        200: z.array(z.any()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/quizzes',
      input: insertQuizSchema,
      responses: {
        201: z.any(),
      },
    },
  },
  flashcards: {
    list: {
      method: 'GET' as const,
      path: '/api/flashcards',
      responses: {
        200: z.array(z.any()),
      },
    },
  },
};

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
  }),
};
