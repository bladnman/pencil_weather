"use client";

import type { LucideIcon } from "lucide-react";
import {
  Sun,
  Cloud,
  CloudDrizzle,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudSnow,
} from "lucide-react";
import { IntensityState } from "@/lib/types";

interface SummaryProps {
  maxProbability: number;
  peakHourLabel: string;
  intensity: IntensityState;
  textMuted: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  sun: Sun,
  cloud: Cloud,
  "cloud-drizzle": CloudDrizzle,
  "cloud-rain": CloudRain,
  "cloud-lightning": CloudLightning,
  snowflake: Snowflake,
  "cloud-snow": CloudSnow,
};

export default function Summary({
  maxProbability,
  peakHourLabel,
  intensity,
  textMuted,
}: SummaryProps) {
  const IconComponent = ICON_MAP[intensity.iconName] || CloudRain;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <span
        className="font-display text-[13px] font-semibold uppercase"
        style={{ color: textMuted, letterSpacing: 2 }}
      >
        Next 5 Hours
      </span>
      <div className="flex items-center gap-3">
        <IconComponent
          size={44}
          color={intensity.accentColor}
          strokeWidth={1.8}
        />
        <span
          data-testid="max-probability"
          className="font-display font-black leading-[0.9]"
          style={{
            fontSize: 80,
            color: intensity.accentColor,
            letterSpacing: -3,
          }}
        >
          {maxProbability}%
        </span>
      </div>
      <p
        className="font-body text-[14px] font-medium"
        style={{ color: intensity.accentColor }}
      >
        {intensity.peakText(peakHourLabel)}
      </p>
    </div>
  );
}
