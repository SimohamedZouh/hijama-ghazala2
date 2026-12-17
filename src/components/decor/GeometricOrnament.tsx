import React from "react";

interface GeometricOrnamentProps {
  className?: string;
}

/**
 * Ornement géométrique islamique très discret (étoile octogonale / Khatam)
 * utilisé exclusivement pour la page الرقية الشرعية au lieu des lignes topographiques.
 */
export function GeometricOrnament({ className = "" }: GeometricOrnamentProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="khatam-pattern"
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            fill="none"
            stroke="#0B5563"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            transform="rotate(45 48 48)"
            fill="none"
            stroke="#B08D3C"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          <circle
            cx="48"
            cy="48"
            r="10"
            fill="none"
            stroke="#B08D3C"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam-pattern)" />
    </svg>
  );
}
