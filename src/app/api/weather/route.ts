import { NextRequest, NextResponse } from "next/server";
import { fetchWeatherData, LOCATIONS } from "@/lib/weather";

export const revalidate = 3600;

export async function GET(request: NextRequest) {
  try {
    const locIndex = parseInt(request.nextUrl.searchParams.get("loc") ?? "0", 10);
    const location = LOCATIONS[locIndex] ?? LOCATIONS[0];
    const data = await fetchWeatherData(location);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Weather API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    );
  }
}
