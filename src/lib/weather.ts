import { WeatherData, HourlyForecast, WeatherCondition } from "./types";

export interface Location {
  name: string;
  lat: number;
  lon: number;
  timezone: string;
}

export const LOCATIONS: Location[] = [
  // Original 5
  { name: "Portland, OR", lat: 45.5152, lon: -122.6784, timezone: "America/Los_Angeles" },
  { name: "Honolulu, HI", lat: 21.3069, lon: -157.8583, timezone: "Pacific/Honolulu" },
  { name: "Tokyo, JP", lat: 35.6762, lon: 139.6503, timezone: "Asia/Tokyo" },
  { name: "Reykjavik, IS", lat: 64.1466, lon: -21.9426, timezone: "Atlantic/Reykjavik" },
  { name: "Singapore", lat: 1.3521, lon: 103.8198, timezone: "Asia/Singapore" },
  // Southeast Asia — rain-heavy
  { name: "Bangkok, TH", lat: 13.7563, lon: 100.5018, timezone: "Asia/Bangkok" },
  { name: "Manila, PH", lat: 14.5995, lon: 120.9842, timezone: "Asia/Manila" },
  { name: "Mumbai, IN", lat: 19.0760, lon: 72.8777, timezone: "Asia/Kolkata" },
  { name: "Jakarta, ID", lat: -6.2088, lon: 106.8456, timezone: "Asia/Jakarta" },
  // Cold / varied
  { name: "New York, NY", lat: 40.7128, lon: -74.0060, timezone: "America/New_York" },
  { name: "Toronto, CA", lat: 43.6532, lon: -79.3832, timezone: "America/Toronto" },
  { name: "Moscow, RU", lat: 55.7558, lon: 37.6173, timezone: "Europe/Moscow" },
  // Classic rain + varied
  { name: "London, UK", lat: 51.5074, lon: -0.1278, timezone: "Europe/London" },
  { name: "Seoul, KR", lat: 37.5665, lon: 126.9780, timezone: "Asia/Seoul" },
  { name: "São Paulo, BR", lat: -23.5505, lon: -46.6333, timezone: "America/Sao_Paulo" },
];

// WMO Weather Code → WeatherCondition mapping
function wmoToCondition(code: number): WeatherCondition {
  if (code === 0 || code === 1) return "clear";
  if (code === 2 || code === 3 || code === 45 || code === 48) return "cloudy";
  if (code === 51 || code === 53 || code === 56) return "light-rain";
  if (code === 55 || code === 57 || code === 61 || code === 63 || code === 65 || code === 66 || code === 67 || code === 80 || code === 81 || code === 82) return "rain";
  if (code === 95 || code === 96 || code === 99) return "storm";
  if (code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) return "snow";
  return "cloudy";
}

function formatHour(dateStr: string): string {
  const date = new Date(dateStr);
  const hours = date.getHours();
  if (hours === 0) return "12 AM";
  if (hours === 12) return "12 PM";
  if (hours > 12) return `${hours - 12} PM`;
  return `${hours} AM`;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

export async function fetchWeatherData(location: Location): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: location.lat.toString(),
    longitude: location.lon.toString(),
    hourly: "precipitation_probability,weather_code,temperature_2m",
    current: "temperature_2m,weather_code",
    temperature_unit: "fahrenheit",
    timezone: location.timezone,
    forecast_days: "2",
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Weather API error: ${res.status}`);
  }

  const data = await res.json();
  return transformWeatherData(data, location);
}

export async function fetchWeatherFromApi(locationIndex: number): Promise<WeatherData> {
  const res = await fetch(`/api/weather?loc=${locationIndex}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

function transformWeatherData(data: {
  current: { temperature_2m: number; weather_code: number };
  hourly: {
    time: string[];
    precipitation_probability: number[];
    weather_code: number[];
    temperature_2m: number[];
  };
}, location: Location): WeatherData {
  // Use the location's local time to find the current hour
  const nowLocal = new Date(new Date().toLocaleString("en-US", { timeZone: location.timezone }));
  const currentHourIndex = data.hourly.time.findIndex((t) => {
    const hourDate = new Date(t);
    return hourDate.getHours() === nowLocal.getHours() && hourDate.getDate() === nowLocal.getDate();
  });

  // Get next 5 hours starting from current hour + 1
  const startIndex = Math.max(0, currentHourIndex + 1);
  const hourlyForecasts: HourlyForecast[] = [];

  for (let i = 0; i < 5; i++) {
    const idx = startIndex + i;
    if (idx < data.hourly.time.length) {
      hourlyForecasts.push({
        time: formatHour(data.hourly.time[idx]),
        hour: new Date(data.hourly.time[idx]).getHours(),
        precipitationProbability: data.hourly.precipitation_probability[idx] ?? 0,
        weatherCode: data.hourly.weather_code[idx] ?? 0,
        temperature: Math.round(data.hourly.temperature_2m[idx] ?? 0),
      });
    }
  }

  const maxProb = Math.max(...hourlyForecasts.map((h) => h.precipitationProbability));
  const peakHour = hourlyForecasts.find((h) => h.precipitationProbability === maxProb);

  const dominantCode = peakHour?.weatherCode ?? data.current.weather_code;
  const condition = wmoToCondition(dominantCode);

  return {
    location: location.name,
    date: formatDate(nowLocal.toISOString()),
    currentTemp: Math.round(data.current.temperature_2m),
    hourlyForecasts,
    maxProbability: maxProb,
    peakHourLabel: peakHour?.time ?? "",
    weatherCondition: condition,
    outlookDescription: `${condition === "clear" ? "Clear skies" : condition === "rain" ? "Rain Expected" : condition === "storm" ? "Storm Expected" : condition === "snow" ? "Snow Expected" : "Overcast"}, ${Math.round(data.current.temperature_2m)}°`,
  };
}
