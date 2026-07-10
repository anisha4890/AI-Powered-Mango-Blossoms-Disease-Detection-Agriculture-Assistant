from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from predict import predict_disease
from recommendation import get_recommendation
from severity import calculate_severity
from translator import translate_text
from chatbot import ask_chatbot

app = FastAPI(
    title="AI Powered Mango Disease Detection and Agricultural Assistant"
)

# ------------------------
# Static Images
# ------------------------

app.mount(
    "/results",
    StaticFiles(directory="results"),
    name="results"
)

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

# ------------------------
# CORS
# ------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------
# Home
# ------------------------

@app.get("/")
def home():

    return {
        "message": "AI Powered Mango Disease Detection and Agricultural Assistant Backend Running"
    }

# ------------------------
# Prediction
# ------------------------

@app.post("/predict")
async def predict(

    image: UploadFile = File(...),

    language: str = Form("en")

):

    image_bytes = await image.read()

    prediction = predict_disease(image_bytes)

    disease = prediction["disease"]

    percentage = prediction["percentage"]

    severity = calculate_severity(percentage)

    recommendation = get_recommendation(
        disease,
        severity
    )

    recommendation = translate_text(
        recommendation,
        language
    )

    return {

        "disease": disease,

        "disease_percentage": percentage,

        "severity": severity,

        "recommendation": recommendation,

        "mask_image": prediction["mask"],

        "uploaded_image": prediction["uploaded_image"]

    }

# ------------------------
# Chatbot
# ------------------------

@app.post("/chat")
async def chat(

    question: str = Form(...),

    disease: str = Form(...),

    severity: str = Form(...),

    language: str = Form("en")

):

    # severity frontend se aa raha hai,
    # lekin chatbot ko sirf disease aur question chahiye

    answer = ask_chatbot(

        disease,

        question

    )

    answer = translate_text(

        answer,

        language

    )

    return {

        "answer": answer

    }