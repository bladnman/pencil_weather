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
import { IntensityState, WeatherCondition } from "@/lib/types";

interface OutlookCardProps {
  condition: WeatherCondition;
  outlookDescription: string;
  intensity: IntensityState;
}

const CONDITION_ICONS: Record<WeatherCondition, LucideIcon> = {
  clear: Sun,
  cloudy: Cloud,
  "light-rain": CloudDrizzle,
  rain: CloudRain,
  storm: CloudLightning,
  snow: Snowflake,
  mixed: CloudSnow,
};

export default function OutlookCard({
  condition,
  outlookDescription,
  intensity,
}: OutlookCardProps) {
  const Icon = CONDITION_ICONS[condition] || CloudRain;

  // Card background adapts to intensity
  const cardBg =
    intensity.level === "storm"
      ? "#1B3A5C"
      : intensity.level === "heavy"
        ? "#2A5478"
        : intensity.level === "moderate"
          ? "#D4E5F5"
          : "#E8F1FD";

  // Text colors adapt for readability on card bg
  const isDarkCard = intensity.level === "storm" || intensity.level === "heavy";
  const titleColor = isDarkCard ? "#A0BCD4" : "#71717A";
  const valueColor = isDarkCard ? "#E2E8F0" : intensity.accentColor;
  const iconColor = isDarkCard ? "#93C5FD" : intensity.accentColor;

  return (
    <div
      className="flex items-center w-full gap-3"
      style={{
        padding: "16px 20px",
        borderRadius: 16,
        backgroundColor: cardBg,
      }}
    >
      <Icon size={24} color={iconColor} strokeWidth={2} />
      <div className="flex flex-col gap-0.5">
        <span
          className="font-body text-[12px] font-medium"
          style={{ color: titleColor }}
        >
          Today&apos;s Outlook
        </span>
        <span
          className="font-display text-[16px] font-bold"
          style={{ color: valueColor }}
        >
          {outlookDescription}
        </span>
      </div>
    </div>
  );
}
