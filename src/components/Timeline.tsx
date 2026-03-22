"use client";

import { HourlyForecast, IntensityState, WeatherCondition } from "@/lib/types";
import BarColumn from "./BarColumn";

interface TimelineProps {
  forecasts: HourlyForecast[];
  intensity: IntensityState;
  textMuted: string;
  weatherCondition: WeatherCondition;
}

export default function Timeline({ forecasts, intensity, textMuted, weatherCondition }: TimelineProps) {
  const maxProb = Math.max(...forecasts.map((f) => f.precipitationProbability));

  return (
    <div
      className="flex items-end w-full flex-1"
      style={{
        gap: 8,
        padding: "16px 4px",
      }}
    >
      {forecasts.map((forecast, i) => (
        <BarColumn
          key={i}
          probability={forecast.precipitationProbability}
          timeLabel={forecast.time}
          isPeak={forecast.precipitationProbability === maxProb && maxProb > 0}
          intensity={intensity}
          maxHeight={220}
          textMuted={textMuted}
          weatherCondition={weatherCondition}
        />
      ))}
    </div>
  );
}
