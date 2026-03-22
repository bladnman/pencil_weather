import { IntensityLevel, IntensityState } from "./types";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(colorA: string, colorB: string, t: number): string {
  const a = hexToRgb(colorA);
  const b = hexToRgb(colorB);
  const r = Math.round(lerp(a.r, b.r, t));
  const g = Math.round(lerp(a.g, b.g, t));
  const bl = Math.round(lerp(a.b, b.b, t));
  return rgbToHex(r, g, bl);
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

// Background color stops from the design system
const BG_STOPS: { pct: number; color: string }[] = [
  { pct: 0, color: "#EDF2F7" },
  { pct: 20, color: "#EDF2F7" },
  { pct: 30, color: "#C8D9EA" },
  { pct: 60, color: "#8BACC8" },
  { pct: 80, color: "#5C7F9E" },
  { pct: 90, color: "#3D5A73" },
  { pct: 100, color: "#3D5A73" },
];

export function getInterpolatedBackground(probability: number): string {
  const p = Math.max(0, Math.min(100, probability));
  for (let i = 0; i < BG_STOPS.length - 1; i++) {
    if (p >= BG_STOPS[i].pct && p <= BG_STOPS[i + 1].pct) {
      const range = BG_STOPS[i + 1].pct - BG_STOPS[i].pct;
      const t = range === 0 ? 0 : (p - BG_STOPS[i].pct) / range;
      return lerpColor(BG_STOPS[i].color, BG_STOPS[i + 1].color, t);
    }
  }
  return BG_STOPS[BG_STOPS.length - 1].color;
}

// Text color interpolation — shifted earlier so moderate backgrounds get lighter text
export function getTextColors(probability: number): {
  primary: string;
  secondary: string;
  muted: string;
} {
  const p = Math.max(0, Math.min(100, probability));
  if (p <= 25) {
    return { primary: "#1A202C", secondary: "#2D3748", muted: "#4A5568" };
  }
  if (p >= 55) {
    return { primary: "#F0F4F8", secondary: "#E2E8F0", muted: "#CBD5E0" };
  }
  // Transition zone 25-55
  const t = (p - 25) / 30;
  return {
    primary: lerpColor("#1A202C", "#F0F4F8", t),
    secondary: lerpColor("#2D3748", "#E2E8F0", t),
    muted: lerpColor("#4A5568", "#CBD5E0", t),
  };
}

export function getIntensityLevel(probability: number): IntensityLevel {
  if (probability <= 10) return "clear";
  if (probability <= 35) return "drizzle";
  if (probability <= 65) return "moderate";
  if (probability <= 85) return "heavy";
  return "storm";
}

export function getAccentColor(probability: number): string {
  const level = getIntensityLevel(probability);
  switch (level) {
    case "clear":
      return "#2E7DD1";
    case "drizzle":
      return "#4A9FD4";
    case "moderate":
      return "#0A4D8C";
    case "heavy":
      return "#3B82F6";
    case "storm":
      return "#93C5FD";
  }
}

export function getIntensityState(probability: number): IntensityState {
  const level = getIntensityLevel(probability);
  const bg = getInterpolatedBackground(probability);
  const textColors = getTextColors(probability);
  const accent = getAccentColor(probability);

  const states: Record<IntensityLevel, Omit<IntensityState, "level" | "backgroundColor" | "accentColor" | "textPrimary" | "textSecondary" | "textMuted">> = {
    clear: {
      barFill: "#B4D7F0",
      barPeakFill: null,
      barPeakGlow: null,
      barShadow: null,
      barCornerRadius: 6,
      barWidth: 44,
      statusLabel: "All Clear",
      statusPillColor: "#4CAF50",
      subtitleText: "No rain expected",
      peakText: () => "Clear skies ahead",
      outlookText: "Enjoy Your Day",
      particleCount: 0,
      particleOpacityRange: [0, 0],
      particleAngle: 0,
      iconName: "sun",
    },
    drizzle: {
      barFill: "#5BA3D9",
      barPeakFill: null,
      barPeakGlow: null,
      barShadow: null,
      barCornerRadius: 12,
      barWidth: 44,
      statusLabel: "Chance of Rain",
      statusPillColor: "#FFC107",
      subtitleText: "Light rain possible",
      peakText: (h) => `Peak at ${h}`,
      outlookText: "Grab an Umbrella",
      particleCount: 4,
      particleOpacityRange: [0.2, 0.3],
      particleAngle: 5,
      iconName: "cloud-drizzle",
    },
    moderate: {
      barFill: "#2878B5",
      barPeakFill: null,
      barPeakGlow: null,
      barShadow: null,
      barCornerRadius: 12,
      barWidth: 44,
      statusLabel: "Rain Likely",
      statusPillColor: "#FF9800",
      subtitleText: "Rain expected",
      peakText: (h) => `Peak at ${h}`,
      outlookText: "Check Hourly Forecast",
      particleCount: 10,
      particleOpacityRange: [0.4, 0.6],
      particleAngle: 12,
      iconName: "cloud-rain",
    },
    heavy: {
      barFill: "#2878B5",
      barPeakFill: "#F59E0B",
      barPeakGlow: "0 0 12px 4px #F59E0B88",
      barShadow: null,
      barCornerRadius: 12,
      barWidth: 44,
      statusLabel: "Rain Incoming",
      statusPillColor: "#F44336",
      subtitleText: "Heavy rain ahead",
      peakText: (h) => `Peak at ${h}`,
      outlookText: "Prepare for Rain",
      particleCount: 20,
      particleOpacityRange: [0.7, 0.85],
      particleAngle: 22,
      iconName: "cloud-rain",
    },
    storm: {
      barFill: "#1B4F8C",
      barPeakFill: "#EF4444",
      barPeakGlow: "0 0 16px 6px #EF444488",
      barShadow: "0 2px 6px #1B4F8C66",
      barCornerRadius: 14,
      barWidth: 52,
      statusLabel: "Storm Approaching",
      statusPillColor: "#B71C1C",
      subtitleText: "Storm arriving soon",
      peakText: (h) => `Peak at ${h}`,
      outlookText: "Seek Shelter Now",
      particleCount: 35,
      particleOpacityRange: [0.9, 1.0],
      particleAngle: 30,
      iconName: "cloud-lightning",
    },
  };

  return {
    level,
    backgroundColor: bg,
    accentColor: accent,
    textPrimary: textColors.primary,
    textSecondary: textColors.secondary,
    textMuted: textColors.muted,
    ...states[level],
  };
}
