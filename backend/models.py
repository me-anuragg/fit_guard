from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime

from backend.database import Base


class WorkoutPrediction(Base):

    __tablename__ = "workout_predictions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    gender = Column(
        String,
        nullable=False
    )
    workout_type = Column(
        String,
        nullable=False,
        default="Other"
    )
    age = Column(
        Integer,
        nullable=False
    )

    height = Column(
        Float,
        nullable=False
    )

    weight = Column(
        Float,
        nullable=False
    )

    duration = Column(
        Float,
        nullable=False
    )

    heart_rate = Column(
        Float,
        nullable=False
    )

    body_temp = Column(
        Float,
        nullable=False
    )

    bmi = Column(
        Float,
        nullable=False
    )

    predicted_calories = Column(
        Float,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )