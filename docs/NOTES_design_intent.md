# Design Intent — Pencil Weather

## Core Philosophy
"An ambient, living interface that you feel before you read."

The app is driven by a single input — rain probability (0-100%) — which controls every visual dimension simultaneously. The user should be able to glance at the screen and immediately understand the weather severity from the background color, particle density, and overall mood before reading any text.

## Key Constraints
- **Mobile-first, mobile-only** at this stage. 393x852px viewport targeting iOS. Browser-based but must maintain mobile experience.
- **Portland, Oregon locked** initially, but location must be configurable later — don't bury the location config too deep.
- **5-hour precipitation window** is the hero metric. Hour-by-hour percentage chance of rain, not just a single number.
- **Precipitation type matters** — not just percentage, but what kind (light rain, heavy storm, etc.).

## Design Decisions That Carry Weight
- The text **escalates in urgency** with probability — "All Clear" → "Chance of Rain" → "Rain Likely" → "Rain Incoming" → "Storm Approaching". This isn't decorative; it's the primary communication channel alongside the visual state.
- Background color is **continuous interpolation**, not discrete jumps. The transition should feel ambient, not steppy.
- The **bar chart peak indicator** (amber/red) and **glow effects** are specifically designed to draw the eye to the worst hour. This is the most important data point for the user's decision-making.
- **Particle system performance** matters — the user mentioned expecting a third-party particle system for this reason. Currently using CSS animations; may need to upgrade to canvas-based if performance issues arise with dense particle counts.

## What This Is NOT
- Not a comprehensive weather app. No 7-day forecast, no hourly temperature chart, no weather alerts system.
- Not designed for multiple locations (yet). The Portland lock-in is intentional for v1.
- Not designed for desktop. Mobile viewport is the only target.

## Future Considerations (from user)
- Location configuration — make it not buried too deep
- Potential backend API key protection if switching to a paid weather API
- Snow particle type (crystalline flakes vs elongated rain drops) — already documented in design system but not yet implemented in code
