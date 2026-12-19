import csv
import logging
import uuid
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
from typing import Optional

import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError

ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "ml_models" / "freshness_model_v3.keras"
CLASS_NAMES_PATH = ROOT / "ml_models" / "class_names_v3.txt"
PENDING_DIR = ROOT / "community_data" / "pending_review"
CSV_PATH = ROOT / "community_data" / "food_records.csv"
IMG_SIZE = (160, 160)
MAX_UPLOAD_BYTES = 10 * 1024 * 1024

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("foodfresh")
app = FastAPI(title="FoodFresh AI API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
model = None
class_names = []

@app.on_event("startup")
def load_model():
    global model, class_names
    if not MODEL_PATH.exists() or not CLASS_NAMES_PATH.exists():
        logger.error("Model or class-name file missing.")
        return
    class_names = [x.strip() for x in CLASS_NAMES_PATH.read_text(encoding="utf-8").splitlines() if x.strip()]
    model = tf.keras.models.load_model(MODEL_PATH, compile=False)
    if model.output_shape[-1] != len(class_names):
        raise RuntimeError(f"Model has {model.output_shape[-1]} outputs but {len(class_names)} class names.")
    logger.info("FoodFresh V3 loaded with %d classes.", len(class_names))

@app.get("/api/health")
def health():
    return {"status": "ok", "model_loaded": model is not None, "model_file": MODEL_PATH.name, "class_count": len(class_names)}

@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(status_code=503, detail="FoodFresh AI model is not loaded.")
    if file.content_type not in {"image/jpeg", "image/png", "image/jpg", "image/webp"}:
        raise HTTPException(status_code=415, detail="Please upload a JPG, PNG or WEBP image.")
    raw = await file.read()
    if not raw or len(raw) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="Image is empty or larger than 10 MB.")
    try:
        with Image.open(BytesIO(raw)) as source:
            image = source.convert("RGB").resize(IMG_SIZE)
            array = np.asarray(image, dtype=np.float32)
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(status_code=400, detail="The uploaded file is not a valid image.")
    batch = tf.keras.applications.mobilenet_v2.preprocess_input(array)
    scores = model.predict(np.expand_dims(batch, axis=0), verbose=0)[0]
    index = int(np.argmax(scores))
    raw_class = class_names[index]
    score = float(scores[index])
    normalized = raw_class.lower()
    condition = "Fresh" if normalized.startswith("fresh") else "Spoiled"
    if "bread" in normalized:
        category = "Bread"
    elif "dairy" in normalized:
        category = "Dairy"
    elif "vegetable" in normalized:
        category = "Vegetables"
    elif "fruit" in normalized or any(x in normalized for x in ("apple", "banana", "orange")):
        category = "Fruits"
    else:
        category = "Unknown"
    return {
        "category": category,
        "condition": condition,
        "confidence": score,
        "explanation": f"Highest-scoring model class: {raw_class}. This is a visual estimate and may be wrong, especially for foods or photo conditions underrepresented in training.",
        "predicted_class": raw_class,
        "top_predictions": [
            {"class": class_names[int(i)], "confidence": float(scores[int(i)])}
            for i in np.argsort(scores)[::-1][:5]
        ],
    }

@app.post("/api/contributions")
async def contribute(
    photo: UploadFile = File(...),
    foodName: str = Form(...),
    category: str = Form(...),
    condition: str = Form(...),
    timeSince: Optional[str] = Form(None),
    notes: Optional[str] = Form(None),
):
    if photo.content_type not in {"image/jpeg", "image/png", "image/jpg"}:
        raise HTTPException(status_code=415, detail="Please upload a JPG or PNG image.")
    raw = await photo.read()
    if not raw or len(raw) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="Image is empty or larger than 10 MB.")
    try:
        with Image.open(BytesIO(raw)) as image:
            image.verify()
    except (UnidentifiedImageError, OSError):
        raise HTTPException(status_code=400, detail="Invalid image file.")
    if condition not in {"Fresh", "Spoiled"}:
        raise HTTPException(status_code=400, detail="Condition must be Fresh or Spoiled.")
    PENDING_DIR.mkdir(parents=True, exist_ok=True)
    CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    submission_id = str(uuid.uuid4())
    extension = ".png" if photo.content_type == "image/png" else ".jpg"
    filename = f"{submission_id}{extension}"
    (PENDING_DIR / filename).write_bytes(raw)
    new_file = not CSV_PATH.exists()
    with CSV_PATH.open("a", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        if new_file:
            writer.writerow(["submission_id", "image", "food_name", "category", "condition", "time_since", "notes", "submitted_at", "status"])
        writer.writerow([submission_id, filename, foodName.strip(), category.strip(), condition, (timeSince or "").strip(), (notes or "").strip(), datetime.now(timezone.utc).isoformat(), "pending_review"])
    return {"reference": f"FF-{submission_id[:8].upper()}", "sentToServer": True, "status": "pending_review", "message": "Contribution received and saved for review. It has not been added to the training dataset."}
