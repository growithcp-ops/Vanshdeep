import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/core/Animations";

interface LuxuryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "ghost" | "dark";
  className?: string;
}

export function LuxuryButton({ children, variant = "primary", className, ...props }: LuxuryButtonProps) {
  const baseStyles = "relative overflow-hidden flex items-center justify-center font-sans text-xs md:text-sm tracking-[0.15em] uppercase transition-all duration-500 ease-out group px-8 py-4 md:px-10 md:py-5";
  
  const variants = {
    primary: "bg-gold text-obsidian hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)] hover:-translate-y-1 hover:bg-[#E5C158]",
    ghost: "border border-gold text-gold hover:text-obsidian hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]",
    dark: "bg-obsidian text-white border border-white/20 hover:border-gold hover:text-gold hover:-translate-y-1"
  };

  return (
    <Magnetic>
      <button className={cn(baseStyles, variants[variant], className)} {...props}>
        {/* Shine effect for primary */}
        {variant === 'primary' && (
          <span className="absolute inset-0 -translate-x-full rotate-[30deg] bg-white/30 group-hover:animate-[shimmer_1.5s_infinite]" />
        )}
        
        {/* Fill effect for ghost */}
        {variant === 'ghost' && (
          <span className="absolute inset-0 w-full h-full bg-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out -z-10" />
        )}
        
        <span className="relative z-10 flex items-center gap-3">
          {children}
        </span>
      </button>
    </Magnetic>
  );
}
