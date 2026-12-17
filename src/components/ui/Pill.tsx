import React from "react";
import { cn } from "@/lib/cn";

interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "gold" | "teal";
}

export function Pill({ children, className, variant = "default", ...props }: PillProps) {
  const variants = {
    default: "border-line bg-paper-2 text-ink",
    gold: "border-gold/50 bg-gold/10 text-[#7a6328]",
    teal: "border-teal/30 bg-teal/10 text-teal",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
