import React from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div" | "footer" | "header";
}

export function Section({
  children,
  className,
  as: Component = "section",
  ...props
}: SectionProps) {
  return (
    <Component className={cn("relative py-14 md:py-20", className)} {...props}>
      {Component === "section" ? <Reveal>{children}</Reveal> : children}
    </Component>
  );
}
