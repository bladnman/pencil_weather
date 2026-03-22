"use client";

import { useMemo } from "react";
import { IntensityState, WeatherCondition } from "@/lib/types";

interface RainParticlesProps {
  intensity: IntensityState;
  weatherCondition: WeatherCondition;
}

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  opacity: number;
  color: string;
  height: number;
  width: number;
  isSnow: boolean;
}

export default function RainParticles({ intensity, weatherCondition }: RainParticlesProps) {
  const isSnow = weatherCondition === "snow" || weatherCondition === "mixed";

  const particles = useMemo(() => {
    if (intensity.particleCount === 0) return [];

    const result: Particle[] = [];
    const [minOpacity, maxOpacity] = intensity.particleOpacityRange;

    for (let i = 0; i < intensity.particleCount; i++) {
      const opacity = minOpacity + Math.random() * (maxOpacity - minOpacity);

      if (isSnow) {
        // Snow: rounder, larger, slower, white
        result.push({
          id: i,
          x: Math.random() * 393,
          delay: Math.random() * 4,
          duration: 3 + Math.random() * 3, // slower fall
          opacity: opacity * 0.9,
          color: "#FFFFFF",
          height: 4 + Math.random() * 4, // rounder
          width: 4 + Math.random() * 4,
          isSnow: true,
        });
      } else {
        // Rain: elongated, faster
        result.push({
          id: i,
          x: Math.random() * 393,
          delay: Math.random() * 3,
          duration: 1.2 + Math.random() * 1.5,
          opacity,
          color: i % 2 === 0 ? "#1B7AE4" : "#3B9BFF",
          height: 8 + Math.random() * 6,
          width: 3,
          isSnow: false,
        });
      }
    }
    return result;
  }, [intensity.particleCount, intensity.particleOpacityRange, isSnow]);

  if (particles.length === 0) return null;

  // Calculate horizontal drift from angle
  const angleDeg = isSnow ? 15 + Math.random() * 10 : intensity.particleAngle;
  const angleRad = (angleDeg * Math.PI) / 180;
  const horizontalDrift = Math.tan(angleRad) * 852; // full screen height worth of drift

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ top: 62, zIndex: 1 }}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className={isSnow ? "snow-flake" : "rain-drop"}
          style={{
            left: p.x,
            backgroundColor: p.color,
            height: p.height,
            width: p.width,
            borderRadius: isSnow ? "50%" : "50%",
            "--particle-delay": `${p.delay}s`,
            "--particle-duration": `${p.duration}s`,
            "--particle-opacity": p.opacity.toString(),
            "--particle-drift": `${horizontalDrift}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
