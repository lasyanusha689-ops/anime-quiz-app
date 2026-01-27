import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface AnimeCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary" | "accent";
}

export function AnimeCard({ 
  children, 
  className, 
  variant = "default",
  ...props 
}: AnimeCardProps) {
  const variantStyles = {
    default: "bg-card border-border",
    primary: "bg-primary text-primary-foreground border-primary-foreground/20",
    secondary: "bg-secondary text-secondary-foreground border-secondary-foreground/20",
    accent: "bg-accent text-accent-foreground border-accent-foreground/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={cn(
        "relative p-6 md:p-8 rounded-2xl border-2 shadow-anime overflow-hidden",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {/* Decorative pattern overlay */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
