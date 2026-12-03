"use client";

import { useEffect, useState } from "react";
import type { AxisKey, CompatibilityAxis } from "@/lib/compatibility";
import { cn } from "cn";

interface CompatibilityRadarChartProps {
  axes: CompatibilityAxis[];
  activeAxis: AxisKey | null;
  onSelectAxis: (key: AxisKey) => void;
  ariaLabel: string;
  axisColumnLabel: string;
  scoreColumnLabel: string;
}

const CX = 210;
const CY = 178;
const MAX_RADIUS = 110;
const RINGS = [25, 50, 75, 100] as const;

function polarPoint(index: number, total: number, radius: number): [number, number] {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return [CX + radius * Math.cos(angle), CY + radius * Math.sin(angle)];
}

function polygonPoints(coords: Array<[number, number]>): string {
  return coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

export function CompatibilityRadarChart({
  axes,
  activeAxis,
  onSelectAxis,
  ariaLabel,
  axisColumnLabel,
  scoreColumnLabel,
}: CompatibilityRadarChartProps) {
  const [reveal, setReveal] = useState(0);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      const id = requestAnimationFrame(() => setReveal(1));
      return () => cancelAnimationFrame(id);
    }

    let frameId = 0;
    const duration = 520;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // حركة ناعمة للرسمة عشان تفتح بشياكة مش تخبط في الوش
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setReveal(eased);
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [axes]);

  const count = axes.length;

  const dataCoords: Array<[number, number]> = axes.map((axis, idx) => {
    const scaledRadius = (axis.score / 100) * MAX_RADIUS * reveal;
    return polarPoint(idx, count, scaledRadius);
  });

  // رسمة الرادار بالـ SVG بتوضح نقط القوة في لمحة واحدة
  return (
    <div className="relative flex w-full flex-col items-center">
      <svg
        viewBox="0 0 420 356"
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full max-w-[27rem] select-none overflow-visible"
      >
        {RINGS.map((ring) => {
          const ringCoords = axes.map((_, idx) =>
            polarPoint(idx, count, (ring / 100) * MAX_RADIUS)
          );
          return (
            <g key={ring}>
              <polygon
                points={polygonPoints(ringCoords)}
                fill="none"
                stroke="currentColor"
                strokeWidth={ring === 100 ? 1.25 : 0.85}
                className="text-border"
              />
              <text
                x={CX + 4}
                y={CY - (ring / 100) * MAX_RADIUS + 11}
                className="fill-muted-foreground font-mono text-[9.5px] tabular-nums"
              >
                {ring}
              </text>
            </g>
          );
        })}

        {axes.map((axis, idx) => {
          const [outerX, outerY] = polarPoint(idx, count, MAX_RADIUS);
          const [labelX, labelY] = polarPoint(idx, count, MAX_RADIUS + 26);
          const isSelected = activeAxis === axis.key;

          const angleDeg = (-90 + (idx * 360) / count + 360) % 360;
          let textAnchor: "start" | "middle" | "end" = "middle";
          if (angleDeg > 20 && angleDeg < 160) textAnchor = "start";
          else if (angleDeg > 200 && angleDeg < 340) textAnchor = "end";

          return (
            <g key={axis.key}>
              <line
                x1={CX}
                y1={CY}
                x2={outerX}
                y2={outerY}
                stroke="currentColor"
                strokeWidth={isSelected ? 1.5 : 0.9}
                className={cn(
                  "transition-colors duration-200",
                  isSelected ? "text-primary" : "text-border"
                )}
              />

              <text
                x={labelX}
                y={labelY}
                textAnchor={textAnchor}
                dominantBaseline="central"
                onClick={() => onSelectAxis(axis.key)}
                className={cn(
                  "cursor-pointer text-[11.5px] font-medium transition-colors duration-200",
                  isSelected ? "fill-foreground font-semibold" : "fill-muted-foreground hover:fill-foreground"
                )}
              >
                {axis.shortLabel} ({axis.score}%)
              </text>
            </g>
          );
        })}

        <polygon
          points={polygonPoints(dataCoords)}
          className="fill-primary/20 stroke-primary"
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {axes.map((axis, idx) => {
          const [px, py] = dataCoords[idx];
          const isSelected = activeAxis === axis.key;

          return (
            <g
              key={axis.key}
              role="button"
              tabIndex={0}
              aria-label={`${axis.label}: ${axis.score}%`}
              onClick={() => onSelectAxis(axis.key)}
              onFocus={() => onSelectAxis(axis.key)}
              onMouseEnter={() => onSelectAxis(axis.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectAxis(axis.key);
                }
              }}
              className="cursor-pointer outline-none"
            >
              <circle
                cx={px}
                cy={py}
                r={14}
                fill="transparent"
              />
              <circle
                cx={px}
                cy={py}
                r={isSelected ? 5.5 : 4}
                className={cn(
                  "transition-all duration-150",
                  isSelected
                    ? "fill-accent-cyan stroke-background"
                    : "fill-primary stroke-background"
                )}
                strokeWidth={2}
              />
            </g>
          );
        })}
      </svg>

      <table className="sr-only">
        <caption>{ariaLabel}</caption>
        <thead>
          <tr>
            <th scope="col">{axisColumnLabel}</th>
            <th scope="col">{scoreColumnLabel}</th>
          </tr>
        </thead>
        <tbody>
          {axes.map((axis) => (
            <tr key={axis.key}>
              <td>{axis.label}</td>
              <td>{axis.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
