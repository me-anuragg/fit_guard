from typing import Literal

from pydantic import BaseModel, Field


class CaloriePredictionRequest(BaseModel):
    gender: Literal["male", "female"] = Field(
        ...,
        description="User gender"
    )
    workout_type: Literal[
        "Running",
        "Walking",
        "Cycling",
        "Strength Training",
        "HIIT",
        "Swimming",
        "Yoga",
        "Other"
    ] = Field(
        ...,
        description="Type of workout"
    )
    age: int = Field(
        ...,
        ge=1,
        le=120
    )

    height: float = Field(
        ...,
        gt=50,
        lt=250
    )

    weight: float = Field(
        ...,
        gt=20,
        lt=300
    )

    duration: float = Field(
        ...,
        ge=1,
        le=300
    )

    heart_rate: float = Field(
        ...,
        ge=30,
        le=250
    )

    body_temp: float = Field(
        ...,
        ge=30,
        le=45
    )