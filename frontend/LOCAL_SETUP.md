# FoodFresh AI — Frontend (run locally)

React 19 + TypeScript + Vite + Tailwind CSS v4 + Lucide icons. No backend is required.

## Requirements
- Node.js 20+ (tested on 24)
- Yarn (`npm install -g yarn`)

## Run in VS Code
```bash
cd frontend
yarn install
yarn dev          # opens on http://localhost:3000
```
Production build: `yarn build` → output in `frontend/dist/` (`yarn preview` to serve it).

> The camera only works on `http://localhost` or an `https://` URL (browser security rule).

> If `vite.config.ts` fails locally because of the `@emergentbase/overlay` plugin, remove that import and
> its entry from the `plugins` array — it is only a hosting-preview helper.

## Project structure
```
src/
  App.tsx                 routes
  main.tsx                providers (React Query, Router)
  index.css               theme: palette, fonts (Playfair Display + DM Sans), utilities
  components/             SiteHeader, SiteFooter, SiteLayout, Logo, Botanical, StepIndicator
  pages/                  Home, ScanChoice, Camera, Upload, Result, Community, HowItWorks, About, NotFound
  lib/
    scan-context.tsx      client-side scan state (image shared camera/upload → result)
    predict.ts            ★ PREDICTION INTEGRATION POINT (TensorFlow API)
    contributions.ts      ★ COMMUNITY DATASET INTEGRATION POINT
    images.ts             photography URLs (Unsplash / Pexels)
```

## Connecting your TensorFlow model
Create `frontend/.env.local`:
```
VITE_PREDICTION_API_URL=http://localhost:8000/predict
VITE_CONTRIBUTION_API_URL=http://localhost:8000/contributions   # optional
```
Prediction endpoint contract: `POST multipart/form-data` with field `file`, returns
`{ "category": "Vegetables", "condition": "Fresh" | "Spoiled", "confidence": 0.93, "explanation": "..." }`.
Remember to enable CORS on your Python API (e.g. `fastapi.middleware.cors.CORSMiddleware`).

Until a URL is set, the result page shows **"AI model integration pending."** — no prediction is ever fabricated.

## Routes
`/` Home · `/scan` Scan choice · `/scan/camera` Camera · `/scan/upload` Upload · `/result` Detection result ·
`/community` · `/how-it-works` · `/about`

## Run the connected FoodFresh AI model + community API

Use Python 3.11 for the backend. Open a second VS Code terminal at the project root:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn server:app --host 127.0.0.1 --port 8001 --reload
```

In the first terminal, run the frontend:

```powershell
cd frontend
yarn install
yarn dev
```

Open http://localhost:3000. Check http://127.0.0.1:8001/api/health; `model_loaded` should be `true`.

The V3 model and its matching class names are stored in `backend/ml_models/`.
Community images are saved to `backend/community_data/pending_review/` and metadata to
`backend/community_data/food_records.csv`. Contributions remain pending review and are not
automatically added to training data.
