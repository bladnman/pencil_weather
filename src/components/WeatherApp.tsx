"use client";

import { useState } from "react";
import { useWeatherData } from "@/hooks/useWeatherData";
import { getIntensityState } from "@/lib/intensity";
import { LOCATIONS } from "@/lib/weather";
import StatusBar from "./StatusBar";
import Header from "./Header";
import Summary from "./Summary";
import Timeline from "./Timeline";
import OutlookCard from "./OutlookCard";
import RainParticles from "./RainParticles";

export default function WeatherApp() {
  const [locationIndex, setLocationIndex] = useState(0);
  const { data, error, loading } = useWeatherData(locationIndex);

  const cycleLocation = () => {
    setLocationIndex((prev) => (prev + 1) % LOCATIONS.length);
  };

  if (loading && !data) {
    return (
      <div
        className="flex items-center justify-center"
        style={{
          width: 393,
          height: 852,
          borderRadius: 40,
          backgroundColor: "#F0F4F8",
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
          <span className="font-body text-sm text-gray-400">Loading weather...</span>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div
        className="flex items-center justify-center"
        style={{
          width: 393,
          height: 852,
          borderRadius: 40,
          backgroundColor: "#F0F4F8",
        }}
      >
        <span className="font-body text-sm text-red-500">{error}</span>
      </div>
    );
  }

  if (!data) return null;

  const intensity = getIntensityState(data.maxProbability);

  return (
    <div
      data-testid="weather-app"
      className="relative flex flex-col overflow-hidden transition-colors duration-1000"
      style={{
        width: 393,
        height: 852,
        borderRadius: 40,
        backgroundColor: intensity.backgroundColor,
      }}
    >
      {/* Rain particle overlay */}
      <RainParticles intensity={intensity} weatherCondition={data.weatherCondition} />

      {/* Status bar */}
      <StatusBar textColor={intensity.textPrimary} />

      {/* Content wrapper */}
      <div
        className="flex flex-col flex-1 relative"
        style={{
          padding: "0 24px 44px 24px",
          gap: 28,
          zIndex: 2,
        }}
      >
        {/* Header: location + date — tap to cycle cities */}
        <Header
          location={data.location}
          date={data.date}
          textPrimary={intensity.textPrimary}
          textSecondary={intensity.textSecondary}
          onTap={cycleLocation}
          loading={loading}
        />

        {/* Summary: icon + percentage + peak */}
        <Summary
          maxProbability={data.maxProbability}
          peakHourLabel={data.peakHourLabel}
          intensity={intensity}
          textMuted={intensity.textMuted}
        />

        {/* Timeline bar chart */}
        <Timeline
          forecasts={data.hourlyForecasts}
          intensity={intensity}
          textMuted={intensity.textMuted}
          weatherCondition={data.weatherCondition}
        />

        {/* Outlook card */}
        <OutlookCard
          condition={data.weatherCondition}
          outlookDescription={data.outlookDescription}
          intensity={intensity}
        />
      </div>
    </div>
  );
}
