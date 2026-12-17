import React from "react";
import { cn } from "@/lib/cn";

interface GoldRuleProps {
  className?: string;
  tone?: "gold" | "cream";
}

export function GoldRule({ className, tone = "gold" }: GoldRuleProps) {
  return (
    <hr
      className={cn(
        "my-6 border-0 border-t",
        tone === "gold" ? "border-gold/30" : "border-paper/20",
        className
      )}
    />
  );
}
