"use client";

import { IntensityState, WeatherCondition } from "@/lib/types";

interface BarColumnProps {
  probability: number;
  timeLabel: string;
  isPeak: boolean;
  intensity: IntensityState;
  maxHeight: number;
  textMuted: string;
  weatherCondition: WeatherCondition;
}

export default function BarColumn({
  probability,
  timeLabel,
  isPeak,
  intensity,
  maxHeight,
  textMuted,
  weatherCondition,
}: BarColumnProps) {
  const barHeight = Math.max(8, (probability / 100) * maxHeight);
  const barWidth = isPeak && intensity.level === "storm" ? 52 : 44;
  const isSnow = weatherCondition === "snow" || weatherCondition === "mixed";

  // Determine bar fill
  let barFill: string | undefined;
  let barGradient: string | undefined;
  let boxShadow: string | undefined;

  if (isPeak && intensity.barPeakFill) {
    barFill = intensity.barPeakFill;
    if (intensity.barPeakGlow) {
      boxShadow = intensity.barPeakGlow;
    }
  } else if (intensity.level === "moderate" || intensity.level === "heavy") {
    barGradient = `linear-gradient(to bottom, #3B9BFF, #1B7AE4)`;
    if (intensity.barShadow) {
      boxShadow = intensity.barShadow;
    }
  } else {
    barFill = intensity.barFill;
    if (intensity.barShadow) {
      boxShadow = intensity.barShadow;
    }
  }

  const cornerRadius =
    intensity.level === "clear"
      ? "6px 6px 0 0"
      : isPeak && intensity.level === "storm"
        ? "14px 14px 0 0"
        : "12px 12px 0 0";

  const pctColor = isPeak ? intensity.accentColor : textMuted;

  return (
    <div
      data-testid="bar-column"
      className="flex flex-col items-center gap-1.5 flex-1"
      style={{ justifyContent: "flex-end", height: "100%" }}
    >
      <span
        className="font-display text-[16px] font-bold"
        style={{ color: pctColor }}
      >
        {probability}%
      </span>
      <div className="relative">
        {/* Ice/frost cap for snow conditions */}
        {isSnow && barHeight > 12 && (
          <div
            style={{
              position: "absolute",
              top: -3,
              left: -2,
              right: -2,
              height: 8,
              borderRadius: "6px 6px 4px 4px",
              background: "linear-gradient(to bottom, #FFFFFF, #D4E8F8)",
              opacity: 0.9,
              zIndex: 1,
            }}
          />
        )}
        <div
          className="transition-all duration-700 ease-out"
          style={{
            width: barWidth,
            height: barHeight,
            borderRadius: cornerRadius,
            background: barGradient || barFill,
            boxShadow: boxShadow || undefined,
          }}
        />
      </div>
      <span
        className="font-body text-[12px] font-medium"
        style={{ color: textMuted }}
      >
        {timeLabel}
      </span>
    </div>
  );
}
