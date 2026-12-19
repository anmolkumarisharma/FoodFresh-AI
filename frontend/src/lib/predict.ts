/**
 * ============================================================
 *  PREDICTION INTEGRATION POINT
 * ============================================================
 * Connect your own Python / TensorFlow prediction API here.
 *
 * 1. Create `frontend/.env.local` with:
 *        VITE_PREDICTION_API_URL=http://localhost:8000/predict
 * 2. Your endpoint should accept `multipart/form-data` with a field named
 *    `file` (the image) and respond with JSON:
 *        {
 *          "category":   "Vegetables",          // predicted food category
 *          "condition":  "Fresh" | "Spoiled",   // visual freshness condition
 *          "confidence": 0.93,                  // 0..1
 *          "explanation": "optional short text"
 *        }
 * 3. Restart `yarn dev`. No other code changes are required.
 *
 * While no URL is configured, the app reports "AI model integration
 * pending" and never fabricates a prediction.
 * ============================================================
 */

export type FreshnessCondition = "Fresh" | "Spoiled";

export interface PredictionApiResponse {
  category: string;
  condition: FreshnessCondition;
  confidence: number;
  explanation?: string;
}

export type PredictionResult =
  | { status: "ok"; data: PredictionApiResponse }
  | { status: "pending" }
  | { status: "error"; message: string };

const PREDICTION_API_URL: string | undefined = import.meta.env.VITE_PREDICTION_API_URL;

export const isModelConnected = (): boolean => Boolean(PREDICTION_API_URL);

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

export async function predictFreshness(imageDataUrl: string): Promise<PredictionResult> {
  if (!PREDICTION_API_URL) return { status: "pending" };

  try {
    const blob = await dataUrlToBlob(imageDataUrl);
    const form = new FormData();
    form.append("file", blob, "food.jpg");
    const res = await fetch(PREDICTION_API_URL, { method: "POST", body: form });
    if (!res.ok) return { status: "error", message: `Prediction service responded with ${res.status}.` };
    const data = (await res.json()) as PredictionApiResponse;
    return { status: "ok", data };
  } catch {
    return { status: "error", message: "Could not reach the prediction service." };
  }
}
