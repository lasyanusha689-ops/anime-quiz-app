import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles, BrainCircuit, Code2, Database } from "lucide-react";
import { AnimeCard } from "@/components/AnimeCard";
import { AnimeButton } from "@/components/AnimeButton";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-[200vw] h-[200vw] bg-[conic-gradient(from_0deg,transparent_0_340deg,var(--primary)_360deg)] opacity-10"
        />
      </div>

      <header className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </header>

      <main className="max-w-4xl w-full z-10 grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1 mb-4 rounded-full bg-accent/10 text-accent font-mono text-sm font-bold border border-accent/20">
              DEV MASTERY QUIZ
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight text-foreground">
              Level Up Your <span className="text-primary">Skills</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground font-body max-w-md">
              Test your knowledge in HTML & DBMS. 10 questions to prove you're ready for production.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex gap-4"
          >
            <Link href="/quiz">
              <AnimeButton size="lg" className="w-full sm:w-auto">
                Start Quiz <Sparkles className="w-5 h-5 ml-2" />
              </AnimeButton>
            </Link>
          </motion.div>
        </div>

        <div className="relative mt-8 md:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="grid gap-4"
          >
            <AnimeCard variant="secondary" className="rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Code2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">HTML5 Mastery</h3>
                  <p className="text-white/80 text-sm">Semantic structure & modern APIs</p>
                </div>
              </div>
            </AnimeCard>
            
            <AnimeCard variant="accent" className="-rotate-2 hover:rotate-0 transition-transform duration-300 translate-x-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Database className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">DBMS Expert</h3>
                  <p className="text-white/80 text-sm">Normalization, SQL & ACID props</p>
                </div>
              </div>
            </AnimeCard>
            
            <AnimeCard className="rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <BrainCircuit className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">10 Questions</h3>
                  <p className="text-muted-foreground text-sm">Quick fire round</p>
                </div>
              </div>
            </AnimeCard>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
