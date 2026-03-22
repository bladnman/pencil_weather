export interface HourlyForecast {
  time: string; // e.g. "10 AM"
  hour: number; // 0-23
  precipitationProbability: number; // 0-100
  weatherCode: number; // WMO weather code
  temperature: number; // Celsius
}

export interface WeatherData {
  location: string;
  date: string; // e.g. "Saturday, March 21"
  currentTemp: number;
  hourlyForecasts: HourlyForecast[];
  maxProbability: number; // highest probability in the 5-hour window
  peakHourLabel: string; // e.g. "2 PM"
  weatherCondition: WeatherCondition;
  outlookDescription: string;
}

export type WeatherCondition =
  | "clear"
  | "cloudy"
  | "light-rain"
  | "rain"
  | "storm"
  | "snow"
  | "mixed";

export type IntensityLevel =
  | "clear"
  | "drizzle"
  | "moderate"
  | "heavy"
  | "storm";

export interface IntensityState {
  level: IntensityLevel;
  backgroundColor: string;
  accentColor: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  barFill: string;
  barPeakFill: string | null;
  barPeakGlow: string | null;
  barShadow: string | null;
  barCornerRadius: number;
  barWidth: number;
  statusLabel: string;
  statusPillColor: string;
  subtitleText: string;
  peakText: (peakHour: string) => string;
  outlookText: string;
  particleCount: number;
  particleOpacityRange: [number, number];
  particleAngle: number;
  iconName: string;
}
