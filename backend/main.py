from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

import joblib
import pandas as pd

from sqlalchemy.orm import Session

from backend.schemas import CaloriePredictionRequest
from backend.database import engine, get_db, Base
from backend.models import WorkoutPrediction


# --------------------------------------------------
# CREATE DATABASE TABLES
# --------------------------------------------------

Base.metadata.create_all(bind=engine)


# --------------------------------------------------
# FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="FitGuard API",
    description="ML-based fitness and calorie prediction API",
    version="1.0.0"
)


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# LOAD ML MODEL
# --------------------------------------------------

MODEL_PATH = (
    r"C:\Users\anura\OneDrive\Desktop\FitGuard"
    r"\models\final\fitguard_calorie_model.pkl"
)

model = joblib.load(MODEL_PATH)


# --------------------------------------------------
# ROOT
# --------------------------------------------------

@app.get("/")
def root():

    return {
        "message": "FitGuard API is running",
        "status": "success"
    }


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "model_loaded": True
    }


# --------------------------------------------------
# CALORIE PREDICTION
# --------------------------------------------------

@app.post("/predict/calories")
def predict_calories(
    data: CaloriePredictionRequest,
    db: Session = Depends(get_db)
):

    # Calculate BMI

    height_m = data.height / 100

    bmi = data.weight / (
        height_m ** 2
    )


    # Create model input

    input_data = pd.DataFrame([
        {
            "Age": data.age,
            "Height": data.height,
            "Weight": data.weight,
            "Duration": data.duration,
            "Heart_Rate": data.heart_rate,
            "Body_Temp": data.body_temp,
            "BMI": bmi,
            "Gender_male": data.gender.lower() == "male"
        }
    ])


    # ML prediction

    prediction = model.predict(
        input_data
    )[0]


    predicted_calories = round(
        float(prediction),
        2
    )


    # --------------------------------------------------
    # SAVE PREDICTION TO DATABASE
    # --------------------------------------------------

    workout = WorkoutPrediction(

        gender=data.gender,

        age=data.age,

        height=data.height,

        weight=data.weight,

        duration=data.duration,

        heart_rate=data.heart_rate,

        body_temp=data.body_temp,

        bmi=round(
            float(bmi),
            2
        ),

        predicted_calories=predicted_calories
    )


    db.add(workout)

    db.commit()

    db.refresh(workout)


    # --------------------------------------------------
    # RESPONSE
    # --------------------------------------------------

    return {

        "id": workout.id,

        "predicted_calories":
            predicted_calories,

        "bmi":
            round(float(bmi), 2),

        "message":
            "Prediction generated and saved successfully"
    }


# --------------------------------------------------
# GET WORKOUT HISTORY
# --------------------------------------------------

@app.get("/history")
def get_history(
    db: Session = Depends(get_db)
):

    records = (
        db.query(
            WorkoutPrediction
        )
        .order_by(
            WorkoutPrediction.created_at.desc()
        )
        .all()
    )


    return [
        {
            "id": record.id,

            "gender": record.gender,

            "age": record.age,

            "height": record.height,

            "weight": record.weight,

            "duration": record.duration,

            "heart_rate": record.heart_rate,

            "body_temp": record.body_temp,

            "bmi": record.bmi,

            "predicted_calories":
                record.predicted_calories,

            "created_at":
                record.created_at
        }

        for record in records
    ]