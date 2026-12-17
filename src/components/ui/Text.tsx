import React from "react";

interface TextProps {
  children: string;
  className?: string;
}

/**
 * Text - Composant qui remplace automatiquement les placeholders [للتأكيد: ...]
 * par un élément stylisé avec la classe .tbc (cadre pointillé doré).
 */
export function Text({ children, className = "" }: TextProps) {
  if (!children) return null;
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.startsWith("[") ? (
          <span key={index} className="tbc" title="معلومة تنتظر تأكيد صاحب المركز">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </span>
  );
}
