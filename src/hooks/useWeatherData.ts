"use client";

import { useState, useEffect, useCallback } from "react";
import { WeatherData } from "@/lib/types";
import { fetchWeatherFromApi } from "@/lib/weather";

export function useWeatherData(locationIndex: number) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const weather = await fetchWeatherFromApi(locationIndex);
      setData(weather);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  }, [locationIndex]);

  // Load when location changes
  useEffect(() => {
    refresh();
  }, [refresh]);

  // Refresh every hour (on the hour)
  useEffect(() => {
    const now = new Date();
    const msUntilNextHour =
      (60 - now.getMinutes()) * 60 * 1000 -
      now.getSeconds() * 1000 -
      now.getMilliseconds();

    const initialTimeout = setTimeout(() => {
      refresh();
      const interval = setInterval(refresh, 60 * 60 * 1000);
      return () => clearInterval(interval);
    }, msUntilNextHour);

    return () => clearTimeout(initialTimeout);
  }, [refresh]);

  // Refresh when page comes back to foreground
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refresh();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [refresh]);

  return { data, error, loading, refresh };
}
