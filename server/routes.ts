import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertQuestionSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.questions.list.path, async (req, res) => {
    const allQuestions = await storage.getAllQuestions();
    // Transform to ClientQuestion (omit correctAnswer)
    const clientQuestions = allQuestions.map(q => ({
      id: q.id,
      questionText: q.questionText,
      options: q.options as string[], // Cast jsonb to string[]
      category: q.category
    }));
    res.json(clientQuestions);
  });

  app.post(api.questions.submit.path, async (req, res) => {
    try {
      const { answers } = api.questions.submit.input.parse(req.body);
      const allQuestions = await storage.getAllQuestions();
      
      let correct = 0;
      let incorrect = 0;

      answers.forEach(answer => {
        const question = allQuestions.find(q => q.id === answer.questionId);
        if (question) {
          if (question.correctAnswer === answer.selectedOption) {
            correct++;
          } else {
            incorrect++;
          }
        }
      });

      const total = answers.length;
      // You might want to calculate score based on total questions available, 
      // but usually it's based on answered ones or just raw count.
      // Let's assume total is the submitted count for this simple logic, 
      // or we could check if all questions were answered. 
      // For now, simple grading of what was submitted.

      const score = Math.round((correct / total) * 100) || 0;

      res.json({
        score,
        total,
        correct,
        incorrect
      });

    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed Data
  const existingQuestions = await storage.getAllQuestions();
  if (existingQuestions.length === 0) {
    const seedQuestions = [
      // HTML
      {
        questionText: "What does HTML stand for?",
        options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"],
        correctAnswer: "Hyper Text Markup Language",
        category: "HTML"
      },
      {
        questionText: "Which tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        correctAnswer: "<h1>",
        category: "HTML"
      },
      {
        questionText: "Which attribute is used to provide an alternative text for an image?",
        options: ["alt", "title", "src", "href"],
        correctAnswer: "alt",
        category: "HTML"
      },
      {
        questionText: "Which character is used to indicate an end tag?",
        options: ["*", "/", "<", "^"],
        correctAnswer: "/",
        category: "HTML"
      },
      {
        questionText: "How can you make a numbered list?",
        options: ["<dl>", "<ul>", "<ol>", "<list>"],
        correctAnswer: "<ol>",
        category: "HTML"
      },
      // DBMS
      {
        questionText: "What does DBMS stand for?",
        options: ["Database Management System", "Data Base Manipulate System", "Database Model System", "Data Binary Management System"],
        correctAnswer: "Database Management System",
        category: "DBMS"
      },
      {
        questionText: "What is a primary key?",
        options: ["A non-unique identifier", "A unique identifier for a record", "A foreign key", "A key to open the database"],
        correctAnswer: "A unique identifier for a record",
        category: "DBMS"
      },
      {
        questionText: "Which SQL statement is used to extract data from a database?",
        options: ["GET", "OPEN", "EXTRACT", "SELECT"],
        correctAnswer: "SELECT",
        category: "DBMS"
      },
      {
        questionText: "Which SQL keyword is used to sort the result-set?",
        options: ["SORT BY", "ORDER BY", "ARRANGE BY", "GROUP BY"],
        correctAnswer: "ORDER BY",
        category: "DBMS"
      },
      {
        questionText: "What does SQL stand for?",
        options: ["Strong Question Language", "Structured Query Language", "Structured Question Language", "Standard Query Language"],
        correctAnswer: "Structured Query Language",
        category: "DBMS"
      }
    ];

    for (const q of seedQuestions) {
      await storage.createQuestion(q);
    }
  }

  return httpServer;
}
