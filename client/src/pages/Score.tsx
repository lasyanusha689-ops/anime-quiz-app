import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { AnimeButton } from "@/components/AnimeButton";
import { AnimeCard } from "@/components/AnimeCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Home, RefreshCcw, Trophy, XCircle, CheckCircle2 } from "lucide-react";
import type { QuizResult } from "@shared/routes";

export default function Score() {
  const [_, setLocation] = useLocation();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const savedResult = localStorage.getItem("quizResult");
    if (!savedResult) {
      setLocation("/");
      return;
    }
    
    const parsed = JSON.parse(savedResult);
    setResult(parsed);

    // Celebration effect if score is good (> 70%)
    if ((parsed.score / parsed.total) > 0.7) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#FF0080', '#00BFFF', '#7928CA']
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#FF0080', '#00BFFF', '#7928CA']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [setLocation]);

  if (!result) return null;

  const percentage = Math.round((result.score / result.total) * 100);
  let grade = "";
  let message = "";
  let colorClass = "";

  if (percentage >= 90) {
    grade = "S";
    message = "Legendary Performance!";
    colorClass = "text-yellow-500";
  } else if (percentage >= 70) {
    grade = "A";
    message = "Excellent Job!";
    colorClass = "text-primary";
  } else if (percentage >= 50) {
    grade = "B";
    message = "Good Effort!";
    colorClass = "text-secondary";
  } else {
    grade = "C";
    message = "Keep Training!";
    colorClass = "text-muted-foreground";
  }

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      <header className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </header>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring" }}
        className="max-w-2xl w-full z-10"
      >
        <AnimeCard className="text-center pb-12">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", delay: 0.2 }}
            className={`w-24 h-24 mx-auto mb-6 rounded-full border-4 border-current flex items-center justify-center text-5xl font-black font-display shadow-anime bg-background ${colorClass}`}
          >
            {grade}
          </motion.div>

          <h1 className="text-4xl font-black font-display mb-2">{message}</h1>
          <p className="text-muted-foreground mb-8">You completed the quiz!</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 px-4">
            <div className="p-4 rounded-xl bg-muted/50 border border-border">
              <div className="text-xs font-bold uppercase text-muted-foreground mb-1">Total Score</div>
              <div className="text-3xl font-black text-foreground">{result.correct}/{result.total}</div>
            </div>
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase text-green-600 dark:text-green-400 mb-1">
                <CheckCircle2 className="w-4 h-4" /> Correct
              </div>
              <div className="text-3xl font-black text-green-600 dark:text-green-400">{result.correct}</div>
            </div>
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase text-red-600 dark:text-red-400 mb-1">
                <XCircle className="w-4 h-4" /> Incorrect
              </div>
              <div className="text-3xl font-black text-red-600 dark:text-red-400">{result.incorrect}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <Link href="/quiz">
              <AnimeButton size="lg" className="w-full sm:w-auto" onClick={() => localStorage.removeItem("quizResult")}>
                Try Again <RefreshCcw className="w-4 h-4 ml-2" />
              </AnimeButton>
            </Link>
            <Link href="/">
              <AnimeButton variant="outline" size="lg" className="w-full sm:w-auto">
                Back Home <Home className="w-4 h-4 ml-2" />
              </AnimeButton>
            </Link>
          </div>
        </AnimeCard>
      </motion.div>
    </div>
  );
}
