import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  questionText: text("question_text").notNull(),
  options: jsonb("options").notNull(), // stored as string[]
  correctAnswer: text("correct_answer").notNull(),
  category: text("category").notNull(), // 'HTML' or 'DBMS'
});

export const insertQuestionSchema = createInsertSchema(questions).omit({ id: true });

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;

// Schema for client-side question display (without correct answer)
export const clientQuestionSchema = z.object({
  id: z.number(),
  questionText: z.string(),
  options: z.array(z.string()),
  category: z.string()
});

export type ClientQuestion = z.infer<typeof clientQuestionSchema>;

export const quizSubmissionSchema = z.object({
  answers: z.array(z.object({
    questionId: z.number(),
    selectedOption: z.string()
  }))
});

export type QuizSubmission = z.infer<typeof quizSubmissionSchema>;

export const quizResultSchema = z.object({
  score: z.number(),
  total: z.number(),
  correct: z.number(),
  incorrect: z.number()
});

export type QuizResult = z.infer<typeof quizResultSchema>;
