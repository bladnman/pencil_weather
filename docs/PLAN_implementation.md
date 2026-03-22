# Pencil Weather — Implementation Plan

## Overview
Mobile-first weather app focused on hourly precipitation forecasting. The entire UI transforms based on rain intensity — one input (rain probability 0-100%) drives all visual dimensions simultaneously.

**Location:** Portland, Oregon (configurable later)
**Viewport:** 393 x 852px (iOS mobile)
**Fonts:** Outfit (display), Inter (body)
**Icons:** Lucide

---

## Architecture

### Stack
- **Framework:** Next.js 14+ (App Router)
  - API routes protect weather API key from client exposure
  - React Server Components where appropriate
- **Styling:** Tailwind CSS v4 + CSS custom properties (design tokens from Pencil)
- **Particle System:** tsparticles (React-friendly, GPU-accelerated)
- **Weather API:** Open-Meteo (free, no API key required, has hourly precipitation probability)
  - Fallback consideration: OpenWeatherMap (requires key)
- **Testing:** Playwright for visual regression
- **TypeScript** throughout

### Why Open-Meteo?
- Free, no API key needed — simplifies initial setup
- Has hourly `precipitation_probability` which is exactly what we need
- Also provides weather condition codes for icon mapping
- Can still add OpenWeatherMap later as alternative

### Data Flow
```
Open-Meteo API → Next.js API Route → React Client Component → UI
```

### Update Strategy
- On app launch (initial page load)
- Every hour (setInterval or on-the-hour cron-style)
- On visibility change (Page Visibility API — foreground detection)

---

## Screen Anatomy (5 Zones)

1. **Status Bar (62px)** — iOS-style: time, signal, wifi, battery (Lucide icons)
2. **Header** — Location name (Outfit 800 24px) + date (Inter 14px)
3. **Summary** — "NEXT 5 HOURS" label, weather icon + giant percentage (Outfit 900 80px), peak callout
4. **Timeline Bar Chart** — 5 bars, one per hour. Height = probability. Bars adapt style per intensity.
5. **Outlook Card** — Rounded card with icon, "Today's Outlook" label, forecast + temp

---

## 5 Intensity States (driven by max rain probability in 5hr window)

| State | Range | Background | Accent | Particles | Bar Fill | Text Tone |
|-------|-------|-----------|--------|-----------|----------|-----------|
| Clear | 0% | #EDF2F7 | — | None | #B4D7F0 | Calm |
| Drizzle | 10-30% | #C8D9EA | #4A9FD4 | 3-5, 20-30% opacity, 0° | #5BA3D9 | Advisory |
| Moderate | 40-60% | #8BACC8 | #0A4D8C | 8-12, 40-60% opacity, 5-10° | #2878B5 | Practical |
| Heavy | 70-90% | #5C7F9E | #07396E | 15-25, 70-85% opacity, 15-25° | #2878B5 + amber peak | Urgent |
| Storm | 90%+ | #3D5A73 | #3A1F8C | 30+, 90-100% opacity, 25-35° | #1B4F8C + red peak + shadows | Critical |

### Background Color Interpolation
Smooth gradient between stops based on actual probability value (not discrete jumps).

### Text Color Adaptation
- Light backgrounds (0-50%): dark text (#1A202C, #2D3748, #4A5568)
- Dark backgrounds (60%+): light text (#E2E8F0, #CBD5E0, #A0AEC0)
- Transition zone around 50-60% for smooth crossover

---

## Labels & Language (by intensity)

| Range | Status Label | Pill Color | Subtitle | CTA |
|-------|-------------|------------|----------|-----|
| 0-10% | All Clear | #4CAF50 | No rain expected | Enjoy Your Day |
| 20-40% | Chance of Rain | #FFC107 | Light rain in X hrs | Grab an Umbrella |
| 50-70% | Rain Likely | #FF9800 | Rain expected this afternoon | Check Hourly Forecast |
| 70-85% | Rain Incoming | #F44336 | Heavy rain within X hr | Prepare for Rain |
| 85%+ | Storm Approaching | #B71C1C | Storm arriving soon | Seek Shelter Now |

---

## Particle System Specification

| Level | Count | Opacity | Angle | Shape |
|-------|-------|---------|-------|-------|
| None | 0 | 0% | — | — |
| Subtle | 3-5 | 20-30% | 0° (vertical) | Elongated ellipse |
| Moderate | 8-12 | 40-60% | 5-10° | Elongated ellipse |
| Heavy | 15-25 | 70-85% | 15-25° | Elongated ellipse |
| Storm | 30+ | 90-100% | 25-35° | Elongated ellipse |

Particle colors: #1B7AE4 and #3B9BFF (alternating)
Shape: Small elongated ellipses (4x10px), rotated to match fall angle

---

## Bar Chart Specification

- **Bar width:** 44px default, 52px for peak hour
- **Corner radius:** [6,6,0,0] for low intensity, [12,12,0,0] for moderate+, [14,14,0,0] for peak
- **Gap between bars:** 8px
- **Fill by intensity:**
  - Low: solid #B4D7F0
  - Moderate: solid #5BA3D9
  - High: gradient #3B9BFF → #1B7AE4, peak bar amber #F59E0B with glow
  - Storm: solid #1B4F8C with drop shadows, peak bar red #EF4444 with intense glow
- **Height:** proportional to probability (0-100% maps to 0-max container height)

---

## Design Tokens (CSS Custom Properties)

All values from Pencil variables — mapped to CSS custom properties for runtime theming.

---

## File Structure

```
pencil_weather/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, metadata
│   │   ├── page.tsx            # Main page (server component wrapper)
│   │   ├── globals.css         # Tailwind + CSS custom properties
│   │   └── api/
│   │       └── weather/
│   │           └── route.ts    # Weather API proxy
│   ├── components/
│   │   ├── WeatherApp.tsx      # Main client component (state management)
│   │   ├── StatusBar.tsx       # iOS-style status bar
│   │   ├── Header.tsx          # Location + date
│   │   ├── Summary.tsx         # Hero zone: icon + percentage + peak
│   │   ├── Timeline.tsx        # Bar chart container
│   │   ├── BarColumn.tsx       # Individual bar column
│   │   ├── OutlookCard.tsx     # Bottom forecast card
│   │   └── RainParticles.tsx   # Particle overlay
│   ├── lib/
│   │   ├── weather.ts          # API fetching + data transformation
│   │   ├── intensity.ts        # Probability → intensity state mapping
│   │   └── types.ts            # TypeScript interfaces
│   └── hooks/
│       └── useWeatherData.ts   # Data fetching hook with auto-refresh
├── tests/
│   ├── visual/
│   │   └── weather.spec.ts     # Playwright visual tests
│   └── mocks/
│       └── weather-data.ts     # Mock data for all intensity levels
├── public/
├── next.config.js
├── tailwind.config.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

---

## Testing Strategy

### Playwright Visual Tests
- Mock API responses for each intensity level (0%, 20%, 50%, 80%, 95%)
- Screenshot comparison for each state
- Verify particle rendering at each level
- Test responsive behavior
- Test data refresh on visibility change

### Mock Data
Pre-built weather response fixtures for:
- Clear sky (0% all hours)
- Light drizzle (10-25% range)
- Moderate rain (40-60% range)
- Heavy rain (70-85% with peak hour)
- Storm (90%+ sustained)

---

## Implementation Order

1. Project scaffolding (Next.js + Tailwind + TypeScript)
2. Design tokens → CSS custom properties
3. Static layout — all 5 zones with hardcoded data
4. Weather API integration (Open-Meteo)
5. Intensity state engine (probability → visual state)
6. Dynamic styling (background, text, bars, accent colors)
7. Particle system integration
8. Auto-refresh logic (visibility API + interval)
9. Playwright setup + visual tests with mocks
10. Polish + verify all 5 intensity states visually
