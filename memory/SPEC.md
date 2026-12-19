# FoodFresh AI — SPEC

Frontend-only website (React/TS/Tailwind). No backend endpoints, no auth, no seed data.

## Routes
- `/` Home: full-screen hero "Know what's fresh. Waste less.", corner scan card, intro, community CTA
- `/scan` Scan choice (resets scan state on mount): Capture & Detect → `/scan/camera`, Upload a Photo → `/scan/upload`
- `/scan/camera` real getUserMedia; Start Camera, Capture Photo → stores dataURL in ScanContext → `/result`; stream stopped on unmount/capture; permission errors handled
- `/scan/upload` local-state preview (no img before selection), JPG/PNG only, Remove / Change Image, Check Freshness → `/result`
- `/result` shows image + prediction from `lib/predict.ts`. With no `VITE_PREDICTION_API_URL`, shows "AI model integration pending." (no fabricated values). Disclaimer + "Scan Another Food" (reset state → `/scan`). Empty state if no scan.
- `/community` contribution form (photo, food, category auto-filled from food, Fresh/Spoiled, optional time/notes); frontend validation; success message states it is NOT stored in a dataset (unless `VITE_CONTRIBUTION_API_URL` set)
- `/how-it-works`, `/about`, `*` 404

## Integration points
- `src/lib/predict.ts` — `VITE_PREDICTION_API_URL`
- `src/lib/contributions.ts` — `VITE_CONTRIBUTION_API_URL`
