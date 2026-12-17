import React from "react";
import { cn } from "@/lib/cn";

interface MountainRidgesProps {
  className?: string;
}

/**
 * MountainRidges - Paysage monochrome d'Ourika
 * Ciel (#C9DCDC), lune pâle (#F3EDE2, 85%) avec fin halo doré,
 * 5 couches de crêtes montagneuses (#9DBEC1 → #6E9EA4 → #3F7B85 → #1C5E69 → #0B3F49)
 * et ruban sinueux discret évoquant l'oued d'Ourika.
 */
export function MountainRidges({ className }: MountainRidgesProps) {
  const ridges = [
    {
      color: "#9DBEC1",
      baseY: 285,
      amplitude: 46,
      frequency: 0.004,
      phase: 0.6,
    },
    {
      color: "#6E9EA4",
      baseY: 330,
      amplitude: 42,
      frequency: 0.0055,
      phase: 1.8,
    },
    {
      color: "#3F7B85",
      baseY: 378,
      amplitude: 38,
      frequency: 0.007,
      phase: 3.2,
    },
    {
      color: "#1C5E69",
      baseY: 425,
      amplitude: 34,
      frequency: 0.009,
      phase: 4.5,
    },
    {
      color: "#0B3F49",
      baseY: 468,
      amplitude: 28,
      frequency: 0.011,
      phase: 5.9,
    },
  ];

  const width = 1440;
  const height = 520;
  const steps = 72;

  const ridgeLayers = ridges.map(({ color, baseY, amplitude, frequency, phase }) => {
    const linePoints: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * width;
      const t = x * frequency + phase;
      const y =
        baseY -
        amplitude * Math.abs(Math.sin(t)) -
        amplitude * 0.28 * Math.sin(2.3 * t + 0.4);

      linePoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const polygonPoints = [`0,${height}`, ...linePoints, `${width},${height}`].join(" ");
    return {
      color,
      pointsString: polygonPoints,
      crestLine: linePoints.join(" "),
    };
  });

  // Ruban sinueux discret évoquant l'oued d'Ourika au premier plan
  const riverPath =
    "M -20,492 C 260,468 480,514 760,486 C 1020,460 1240,506 1460,478";

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="block h-full w-full"
      >
        {/* Ciel Ourika */}
        <rect width={width} height={height} fill="#C9DCDC" />

        {/* Lune pâle + fin halo doré */}
        <circle
          cx="1120"
          cy="115"
          r="56"
          fill="none"
          stroke="#B08D3C"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          className="animate-moon"
        />
        <circle cx="1120" cy="115" r="46" fill="#F3EDE2" fillOpacity="0.85" />

        {/* 5 crêtes d'Ourika avec liseré doré très subtil */}
        {ridgeLayers.map(({ color, pointsString, crestLine }, idx) => (
          <g key={idx}>
            <polygon points={pointsString} fill={color} />
            <polyline
              points={crestLine}
              fill="none"
              stroke="#B08D3C"
              strokeOpacity={0.14 + idx * 0.03}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Oued d'Ourika en ruban discret */}
        <path
          d={riverPath}
          fill="none"
          stroke="#9DBEC1"
          strokeOpacity="0.28"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={riverPath}
          fill="none"
          stroke="#F3EDE2"
          strokeOpacity="0.16"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
