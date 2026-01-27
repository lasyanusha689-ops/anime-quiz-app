import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useQuestions, useSubmitQuiz } from "@/hooks/use-quiz";
import { AnimeButton } from "@/components/AnimeButton";
import { AnimeCard } from "@/components/AnimeCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Loader2, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import confetti from "canvas-confetti";

export default function Quiz() {
  const [_, setLocation] = useLocation();
  const { data: questions, isLoading, isError } = useQuestions();
  const { mutate: submitQuiz, isPending: isSubmitting } = useSubmitQuiz();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [direction, setDirection] = useState(1);

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="font-mono text-muted-foreground animate-pulse">Loading Questions...</p>
      </div>
    );
  }

  // Error State
  if (isError || !questions || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <AnimeCard className="max-w-md w-full text-center border-destructive/50">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Failed to load quiz</h2>
          <p className="text-muted-foreground mb-6">Something went wrong while fetching the questions.</p>
          <AnimeButton onClick={() => window.location.reload()}>Try Again</AnimeButton>
        </AnimeCard>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const hasAnsweredCurrent = !!answers[currentQuestion.id];

  const handleOptionSelect = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    const formattedAnswers = Object.entries(answers).map(([questionId, selectedOption]) => ({
      questionId: Number(questionId),
      selectedOption
    }));

    submitQuiz({ answers: formattedAnswers }, {
      onSuccess: (result) => {
        // Pass result to score page via location state or query params (using localstorage here for simplicity across reloads if needed, but wouter location state is tricky without history API)
        // Using localStorage to safely pass the object
        localStorage.setItem("quizResult", JSON.stringify(result));
        setLocation("/score");
      }
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 flex flex-col relative overflow-hidden">
      {/* Top Bar */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between mb-8 z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold font-mono shadow-anime-sm">
            {currentIndex + 1}
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase font-bold text-muted-foreground tracking-wider">Question</span>
            <span className="font-mono font-bold text-sm">of {totalQuestions}</span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      {/* Progress Bar */}
      <div className="max-w-3xl w-full mx-auto mb-8 z-10">
        <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 text-muted-foreground">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-3 border-2 border-border" />
      </div>

      {/* Question Card */}
      <main className="flex-1 flex flex-col items-center justify-start max-w-3xl w-full mx-auto z-10 pb-8">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 50 : -50, rotate: direction > 0 ? 2 : -2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -50 : 50, rotate: direction > 0 ? -2 : 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full"
          >
            <AnimeCard className="w-full min-h-[400px] flex flex-col">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-md bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-3">
                  {currentQuestion.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight font-display">
                  {currentQuestion.questionText}
                </h2>
              </div>

              <div className="grid gap-3 md:grid-cols-2 mt-auto">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = answers[currentQuestion.id] === option;
                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleOptionSelect(option)}
                      className={`
                        relative p-4 rounded-xl text-left border-2 transition-all duration-200 group
                        ${isSelected 
                          ? "bg-primary text-white border-primary shadow-anime-sm" 
                          : "bg-background hover:bg-muted border-border hover:border-primary/50"}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold border-2
                          ${isSelected ? "bg-white text-primary border-white" : "bg-muted text-muted-foreground border-border group-hover:border-primary/50"}
                        `}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="font-medium text-sm md:text-base">{option}</span>
                        {isSelected && (
                          <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }}
                            className="ml-auto"
                          >
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </AnimeCard>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="w-full flex justify-end mt-8">
          <AnimeButton 
            size="lg" 
            onClick={handleNext} 
            disabled={!hasAnsweredCurrent}
            loading={isSubmitting}
            className="w-full md:w-auto"
          >
            {currentIndex === totalQuestions - 1 ? "Submit Quiz" : "Next Question"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </AnimeButton>
        </div>
      </main>
    </div>
  );
}
