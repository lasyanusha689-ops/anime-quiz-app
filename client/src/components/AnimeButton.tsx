import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface AnimeButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function AnimeButton({
  children,
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  ...props
}: AnimeButtonProps) {
  const baseStyles = "relative font-display font-bold uppercase tracking-wider rounded-xl transition-colors select-none flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-white border-2 border-black dark:border-white shadow-anime hover:shadow-anime-hover active:shadow-anime-active",
    secondary: "bg-secondary text-white border-2 border-black dark:border-white shadow-anime hover:shadow-anime-hover active:shadow-anime-active",
    outline: "bg-transparent text-foreground border-2 border-current hover:bg-muted/20",
    ghost: "bg-transparent text-foreground hover:bg-muted/50",
  };
  
  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          Loading...
        </>
      ) : children}
    </motion.button>
  );
}
