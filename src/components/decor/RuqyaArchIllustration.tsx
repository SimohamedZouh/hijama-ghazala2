import React from "react";
import { cn } from "@/lib/cn";

interface RuqyaArchIllustrationProps {
  compact?: boolean;
  className?: string;
}

/**
 * RuqyaArchIllustration - Illustration vectorielle géométrique islamique
 * sobre et déterministe (arche marocaine, rosace Khatam à 8/16 branches,
 * et pupitre Rehal en mode étendu) sans aucune représentation humaine.
 */
export function RuqyaArchIllustration({
  compact = false,
  className,
}: RuqyaArchIllustrationProps) {
  const rosetteAngles = [0, 22.5, 45, 67.5];

  return (
    <svg
      viewBox="0 0 360 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="ruqya-paper-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EBE3D4" />
          <stop offset="100%" stopColor="#F3EDE2" />
        </linearGradient>
      </defs>

      {/* Fond papier chaud */}
      <rect width="360" height="460" fill="url(#ruqya-paper-grad)" />

      {/* Double arche marocaine concentrique */}
      <path
        d="M 32,436 L 32,188 A 148,148 0 0 1 328,188 L 328,436 Z"
        fill="none"
        stroke="#0B5563"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path
        d="M 48,424 L 48,192 A 132,132 0 0 1 312,192 L 312,424 Z"
        fill="none"
        stroke="#B08D3C"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Fil doré de suspension sous la clé de voûte */}
      <line
        x1="180"
        y1="60"
        x2="180"
        y2="112"
        stroke="#B08D3C"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Rosace géométrique Khatam centrale (8 et 16 branches) */}
      <g transform="translate(180 184)">
        <circle
          cx="0"
          cy="0"
          r="72"
          fill="none"
          stroke="#B08D3C"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle
          cx="0"
          cy="0"
          r="58"
          fill="none"
          stroke="#0B5563"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g className="animate-khatam">
          {rosetteAngles.map((angle, idx) => (
            <rect
              key={angle}
              x="-44"
              y="-44"
              width="88"
              height="88"
              transform={`rotate(${angle})`}
              fill="none"
              stroke={idx % 2 === 0 ? "#B08D3C" : "#0B5563"}
              strokeOpacity={idx % 2 === 0 ? 0.55 : 0.35}
              strokeWidth="1.1"
            />
          ))}
        </g>
        <circle
          cx="0"
          cy="0"
          r="18"
          fill="#F3EDE2"
          stroke="#B08D3C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <circle
          cx="0"
          cy="0"
          r="6"
          fill="#0B5563"
          fillOpacity="0.7"
        />
      </g>

      {/* Détails en mode page complète : livre ouvert sur pupitre (Rehal) + 2 astres dorés */}
      {!compact && (
        <g>
          {/* Astres octogonaux dorés */}
          {[88, 272].map((cx) => (
            <g key={cx} transform={`translate(${cx} 302)`}>
              <rect
                x="-8"
                y="-8"
                width="16"
                height="16"
                fill="none"
                stroke="#B08D3C"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <rect
                x="-8"
                y="-8"
                width="16"
                height="16"
                transform="rotate(45)"
                fill="none"
                stroke="#B08D3C"
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <circle cx="0" cy="0" r="2" fill="#0B5563" fillOpacity="0.65" />
            </g>
          ))}

          {/* Livre ouvert (المصحف) sur pupitre Rehal minimaliste */}
          <g transform="translate(180 350)">
            {/* Pages ouvertes */}
            <path
              d="M 0,10 C -22,0 -52,-2 -76,8 L -76,-34 C -52,-42 -22,-40 0,-28 C 22,-40 52,-42 76,-34 L 76,8 C 52,-2 22,0 0,10 Z"
              fill="#F3EDE2"
              stroke="#0B5563"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Reliure centrale et lignes subtiles de page */}
            <line
              x1="0"
              y1="-28"
              x2="0"
              y2="10"
              stroke="#B08D3C"
              strokeOpacity="0.75"
              strokeWidth="1.2"
            />
            <line
              x1="-56"
              y1="-20"
              x2="-16"
              y2="-14"
              stroke="#0B5563"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <line
              x1="-56"
              y1="-10"
              x2="-16"
              y2="-4"
              stroke="#0B5563"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <line
              x1="16"
              y1="-14"
              x2="56"
              y2="-20"
              stroke="#0B5563"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <line
              x1="16"
              y1="-4"
              x2="56"
              y2="-10"
              stroke="#0B5563"
              strokeOpacity="0.28"
              strokeWidth="1"
            />

            {/* Support croisé Rehal */}
            <path
              d="M -62,14 L 42,50 M 62,14 L -42,50"
              fill="none"
              stroke="#B08D3C"
              strokeOpacity="0.75"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line
              x1="-92"
              y1="56"
              x2="92"
              y2="56"
              stroke="#0B5563"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </g>
        </g>
      )}
    </svg>
  );
}
