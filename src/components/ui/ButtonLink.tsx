import React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "whatsapp" | "outline";
  className?: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  onClick,
}: ButtonLinkProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[8px] px-6 py-3.5 text-base font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none border border-transparent";

  const variantClasses = {
    primary: "bg-teal text-paper hover:bg-teal-deep border-teal",
    whatsapp: "bg-wa text-ink font-semibold hover:brightness-95 border-wa",
    outline: "border-gold text-teal bg-transparent hover:bg-gold/10",
  };

  const combinedClasses = cn(baseClasses, variantClasses[variant], className);

  if (external || href.startsWith("http") || href.startsWith("https://wa.me") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={combinedClasses}
        target={href.startsWith("tel:") ? undefined : "_blank"}
        rel={href.startsWith("tel:") ? undefined : "noopener noreferrer"}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={combinedClasses}>
      {children}
    </Link>
  );
}
