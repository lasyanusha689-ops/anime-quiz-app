import { z } from 'zod';
import { clientQuestionSchema, quizSubmissionSchema, quizResultSchema } from './schema';
export * from './schema';

export const api = {
  questions: {
    list: {
      method: 'GET' as const,
      path: '/api/questions',
      responses: {
        200: z.array(clientQuestionSchema),
      },
    },
    submit: {
      method: 'POST' as const,
      path: '/api/quiz/submit',
      input: quizSubmissionSchema,
      responses: {
        200: quizResultSchema,
        400: z.object({ message: z.string() }),
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
