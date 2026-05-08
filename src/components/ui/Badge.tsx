import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "gold" | "orange";
}

export default function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
        variant === "gold" && "text-warframe-gold border-warframe-gold/30 bg-warframe-gold/10",
        variant === "orange" && "text-warframe-orange border-warframe-orange/30 bg-warframe-orange/10",
        variant === "default" && "text-warframe-muted border-warframe-border bg-warframe-surface",
        className
      )}
    >
      {children}
    </span>
  );
}
