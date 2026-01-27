import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type QuizSubmission, type QuizResult } from "@shared/routes";

// GET /api/questions
export function useQuestions() {
  return useQuery({
    queryKey: [api.questions.list.path],
    queryFn: async () => {
      const res = await fetch(api.questions.list.path);
      if (!res.ok) throw new Error("Failed to fetch questions");
      return api.questions.list.responses[200].parse(await res.json());
    },
    // Keep data fresh but don't re-fetch during the quiz session unnecessarily
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

// POST /api/quiz/submit
export function useSubmitQuiz() {
  return useMutation({
    mutationFn: async (submission: QuizSubmission) => {
      const validated = api.questions.submit.input.parse(submission);
      const res = await fetch(api.questions.submit.path, {
        method: api.questions.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Invalid submission");
        }
        throw new Error("Failed to submit quiz");
      }
      
      return api.questions.submit.responses[200].parse(await res.json());
    },
  });
}
