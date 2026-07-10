from ultralytics import YOLO
import cv2
import numpy as np
import os
import uuid
import io

from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

# -------------------------------
# Load YOLO Model
# -------------------------------

MODEL_PATH = "../model/best.pt"

model = YOLO(MODEL_PATH)

# -------------------------------
# Folders
# -------------------------------

UPLOAD_FOLDER = "uploads"
RESULT_FOLDER = "results"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULT_FOLDER, exist_ok=True)

# -------------------------------
# Prediction Function
# -------------------------------

def predict_disease(image_bytes):

    filename = f"{uuid.uuid4()}.jpg"

    image_path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    # Save uploaded image (Supports JPG, PNG, HEIC)
    try:
        image_pil = Image.open(io.BytesIO(image_bytes))
        image_pil = image_pil.convert("RGB")
        image_pil.save(image_path, format="JPEG")

    except Exception:
        with open(image_path, "wb") as f:
            f.write(image_bytes)

    print("Saved Image:", image_path)

    # Read image using OpenCV
    image = cv2.imread(image_path)

    if image is None:
        print("❌ OpenCV cannot read image.")

        return {
            "disease": "Image Read Error",
            "percentage": 0,
            "mask": "",
            "uploaded_image": f"/uploads/{filename}"
        }

    print("✅ Image Loaded:", image.shape)

    # YOLO Prediction
    results = model.predict(
        image_path,
        conf=0.25,
        save=False
    )

    if len(results) == 0:
        return {
            "disease": "Unable to detect",
            "percentage": 0,
            "mask": "",
            "uploaded_image": f"/uploads/{filename}"
        }

    result = results[0]

    # Healthy Image
    if len(result.boxes.cls) == 0:
        return {
            "disease": "Healthy",
            "percentage": 0,
            "mask": "",
            "uploaded_image": f"/uploads/{filename}"
        }

    cls = int(result.boxes.cls[0])
    disease = model.names[cls]

    h, w = image.shape[:2]
    total_pixels = h * w

    percentage = 0

    if result.masks is not None:
        mask = result.masks.data[0].cpu().numpy()
        mask = cv2.resize(mask, (w, h))

        disease_pixels = np.sum(mask > 0.5)

        percentage = round(
            disease_pixels / total_pixels * 100,
            2
        )

    plotted = result.plot()

    mask_filename = filename

    mask_path = os.path.join(
        RESULT_FOLDER,
        mask_filename
    )

    cv2.imwrite(mask_path, plotted)

    return {
        "disease": disease,
        "percentage": percentage,
        "mask": f"/results/{mask_filename}",
        "uploaded_image": f"/uploads/{filename}"
    }