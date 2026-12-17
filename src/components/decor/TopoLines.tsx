import React from "react";

interface TopoLinesProps {
  tone?: "gold" | "cream";
  className?: string;
}

interface CenterConfig {
  cx: number;
  cy: number;
  seed: number;
  curves: number;
  startR: number;
  stepR: number;
}

/**
 * TopoLines - Lignes topographiques de l'Atlas & Ourika.
 * Calcul déterministe (aucun Math.random) de 28 courbes fermées avec déformations ondulantes.
 */
export function TopoLines({ tone = "gold", className = "" }: TopoLinesProps) {
  const centers: CenterConfig[] = [
    { cx: 320, cy: 260, seed: 1.25, curves: 9, startR: 24, stepR: 20 },
    { cx: 880, cy: 220, seed: 2.85, curves: 10, startR: 26, stepR: 22 },
    { cx: 620, cy: 460, seed: 4.15, curves: 9, startR: 22, stepR: 21 },
  ];

  const strokeColor = tone === "gold" ? "#b08d3c" : "#f3ede2";
  const strokeOpacity = tone === "gold" ? 0.25 : 0.15;

  const paths: string[] = [];

  centers.forEach(({ cx, cy, seed, curves, startR, stepR }) => {
    for (let l = 1; l <= curves; l++) {
      const r = startR + l * stepR;
      const points: string[] = [];
      const numPoints = 64;

      for (let i = 0; i < numPoints; i++) {
        const t = (i / numPoints) * 2 * Math.PI;
        // Déformation harmonique basée sur les sinus/cosinus de la formule officielle
        const deformation =
          1 +
          0.16 * Math.sin(3 * t + seed + l * 0.35) +
          0.08 * Math.sin(5 * t + 2.1 * seed) +
          0.05 * Math.cos(7 * t + 0.6 * l);

        const x = cx + r * deformation * Math.cos(t) * 1.25;
        const y = cy + r * deformation * Math.sin(t) * 0.8;

        points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }

      points.push("Z");
      paths.push(points.join(" "));
    }
  });

  return (
    <svg
      viewBox="0 0 1280 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`animate-topo pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {paths.map((d, index) => (
        <path
          key={index}
          d={d}
          fill="none"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
