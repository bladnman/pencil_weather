import { WeatherData } from "../../src/lib/types";

// Helper to generate hour labels from current time
function getHourLabels(startHour: number): string[] {
  const labels: string[] = [];
  for (let i = 0; i < 5; i++) {
    const h = (startHour + i + 1) % 24;
    if (h === 0) labels.push("12 AM");
    else if (h === 12) labels.push("12 PM");
    else if (h > 12) labels.push(`${h - 12} PM`);
    else labels.push(`${h} AM`);
  }
  return labels;
}

const hours = getHourLabels(10); // Starting from 10 AM → 11 AM, 12 PM, 1 PM, 2 PM, 3 PM

export const MOCK_CLEAR: WeatherData = {
  location: "Portland, OR",
  date: "Saturday, March 21",
  currentTemp: 58,
  hourlyForecasts: [
    { time: "11 AM", hour: 11, precipitationProbability: 0, weatherCode: 0, temperature: 56 },
    { time: "12 PM", hour: 12, precipitationProbability: 0, weatherCode: 0, temperature: 58 },
    { time: "1 PM", hour: 13, precipitationProbability: 0, weatherCode: 1, temperature: 60 },
    { time: "2 PM", hour: 14, precipitationProbability: 0, weatherCode: 1, temperature: 61 },
    { time: "3 PM", hour: 15, precipitationProbability: 0, weatherCode: 0, temperature: 59 },
  ],
  maxProbability: 0,
  peakHourLabel: "",
  weatherCondition: "clear",
  outlookDescription: "Clear skies, 58°",
};

export const MOCK_DRIZZLE: WeatherData = {
  location: "Portland, OR",
  date: "Saturday, March 21",
  currentTemp: 52,
  hourlyForecasts: [
    { time: "11 AM", hour: 11, precipitationProbability: 10, weatherCode: 2, temperature: 50 },
    { time: "12 PM", hour: 12, precipitationProbability: 15, weatherCode: 3, temperature: 51 },
    { time: "1 PM", hour: 13, precipitationProbability: 25, weatherCode: 51, temperature: 52 },
    { time: "2 PM", hour: 14, precipitationProbability: 30, weatherCode: 51, temperature: 51 },
    { time: "3 PM", hour: 15, precipitationProbability: 20, weatherCode: 3, temperature: 50 },
  ],
  maxProbability: 30,
  peakHourLabel: "2 PM",
  weatherCondition: "light-rain",
  outlookDescription: "Light Drizzle, 52°",
};

export const MOCK_MODERATE: WeatherData = {
  location: "Portland, OR",
  date: "Saturday, March 21",
  currentTemp: 48,
  hourlyForecasts: [
    { time: "11 AM", hour: 11, precipitationProbability: 30, weatherCode: 61, temperature: 48 },
    { time: "12 PM", hour: 12, precipitationProbability: 45, weatherCode: 61, temperature: 47 },
    { time: "1 PM", hour: 13, precipitationProbability: 55, weatherCode: 63, temperature: 46 },
    { time: "2 PM", hour: 14, precipitationProbability: 60, weatherCode: 63, temperature: 46 },
    { time: "3 PM", hour: 15, precipitationProbability: 50, weatherCode: 61, temperature: 47 },
  ],
  maxProbability: 60,
  peakHourLabel: "2 PM",
  weatherCondition: "rain",
  outlookDescription: "Rain Expected, 48°",
};

export const MOCK_HEAVY: WeatherData = {
  location: "Portland, OR",
  date: "Saturday, March 21",
  currentTemp: 44,
  hourlyForecasts: [
    { time: "10 AM", hour: 10, precipitationProbability: 15, weatherCode: 61, temperature: 44 },
    { time: "11 AM", hour: 11, precipitationProbability: 35, weatherCode: 61, temperature: 44 },
    { time: "12 PM", hour: 12, precipitationProbability: 55, weatherCode: 63, temperature: 43 },
    { time: "1 PM", hour: 13, precipitationProbability: 70, weatherCode: 65, temperature: 42 },
    { time: "2 PM", hour: 14, precipitationProbability: 80, weatherCode: 65, temperature: 42 },
  ],
  maxProbability: 80,
  peakHourLabel: "2 PM",
  weatherCondition: "rain",
  outlookDescription: "Rain Expected, 44°",
};

export const MOCK_STORM: WeatherData = {
  location: "Portland, OR",
  date: "Saturday, March 21",
  currentTemp: 41,
  hourlyForecasts: [
    { time: "10 AM", hour: 10, precipitationProbability: 45, weatherCode: 63, temperature: 43 },
    { time: "11 AM", hour: 11, precipitationProbability: 65, weatherCode: 65, temperature: 42 },
    { time: "12 PM", hour: 12, precipitationProbability: 80, weatherCode: 65, temperature: 41 },
    { time: "1 PM", hour: 13, precipitationProbability: 90, weatherCode: 95, temperature: 40 },
    { time: "2 PM", hour: 14, precipitationProbability: 95, weatherCode: 95, temperature: 40 },
  ],
  maxProbability: 95,
  peakHourLabel: "2 PM",
  weatherCondition: "storm",
  outlookDescription: "Storm Expected, 41°",
};

export const ALL_MOCKS = {
  clear: MOCK_CLEAR,
  drizzle: MOCK_DRIZZLE,
  moderate: MOCK_MODERATE,
  heavy: MOCK_HEAVY,
  storm: MOCK_STORM,
} as const;
