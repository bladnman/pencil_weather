# Pencil Weather

A mobile-first weather app focused on hourly precipitation forecasting. The entire UI transforms based on rain intensity — background color, particle effects, text tone, and bar chart styling all respond to a single input: rain probability.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4)

![Pencil Weather — Clear in Honolulu, Rain in Portland, Storm in Tokyo](docs/hero.png)

## What It Does

Displays the chance of precipitation for the next 5 hours in Portland, Oregon. Instead of showing raw numbers, the app communicates weather severity through five visual intensity states:


| State    | Probability | What You See                                                          |
| -------- | ----------- | --------------------------------------------------------------------- |
| Clear    | 0%          | Light background, no particles, "All Clear"                           |
| Drizzle  | 10–30%      | Subtle blue shift, a few rain drops, "Chance of Rain"                 |
| Moderate | 40–60%      | Deeper blue, moderate particles, "Rain Likely"                        |
| Heavy    | 70–90%      | Dark background, dense rain, amber peak bar, "Rain Incoming"          |
| Storm    | 90%+        | Darkest palette, intense particles, red peak bar, "Storm Approaching" |


## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a mobile viewport (393×852px recommended).

### Build for Production

```bash
npm run build
npm start
```

## Testing

Visual regression tests use Playwright with mocked weather data covering all five intensity states.

```bash
# Install Playwright browsers (first time)
npx playwright install

# Run tests
npm test

# Run tests with UI
npm run test:ui
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + CSS custom properties
- **Icons:** Lucide React
- **Weather API:** [Open-Meteo](https://open-meteo.com/) (free, no API key required)
- **Testing:** Playwright

## Project Structure

```
src/
├── app/
│   ├── api/weather/route.ts   # Weather API proxy
│   ├── globals.css            # Tailwind + design tokens
│   ├── layout.tsx             # Root layout, fonts
│   └── page.tsx               # Entry point
├── components/
│   ├── WeatherApp.tsx         # Main client component
│   ├── StatusBar.tsx          # iOS-style status bar
│   ├── Header.tsx             # Location + date
│   ├── Summary.tsx            # Hero percentage + peak callout
│   ├── Timeline.tsx           # Bar chart container
│   ├── BarColumn.tsx          # Individual bar
│   ├── OutlookCard.tsx        # Forecast card
│   └── RainParticles.tsx      # Particle overlay
├── hooks/
│   └── useWeatherData.ts      # Auto-refreshing data hook
└── lib/
    ├── intensity.ts           # Probability → visual state
    ├── types.ts               # TypeScript interfaces
    └── weather.ts             # API fetch + transform
```

## Design

The visual design was created in [Pencil](https://pencil.li) — source files are in `docs/pencil/`. Design intent and implementation notes live in `docs/`.

## License

Have at it!