# 🔥 FitGuard — ML-Powered Fitness & Calorie Prediction System

FitGuard is a full-stack machine learning fitness application that predicts
calorie expenditure based on workout and physiological parameters.

The project combines a trained Machine Learning model with a **FastAPI
backend, React frontend, and SQLite database** to provide an end-to-end
fitness prediction system.

---

## 🚀 Project Overview

FitGuard takes user workout and physiological information such as:

- Gender
- Age
- Height
- Weight
- Workout duration
- Heart rate
- Body temperature

and uses a trained Machine Learning model to estimate the calories burned
during the workout.

The prediction is returned through a FastAPI REST API and stored in a SQLite
database so that previous workout predictions can be viewed through the
application.

---

## 🧠 Core Workflow

```text
                    USER
                      │
                      ▼
             React Frontend
                      │
                      │ Axios
                      ▼
             FastAPI Backend
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
   Input Validation          BMI Calculation
          │
          ▼
     ML Model
          │
          ▼
 Calorie Prediction
          │
          ▼
     SQLite Database
          │
          ▼
      Workout History
          │
          ▼
       React UI
````

---

# 🤖 Machine Learning Pipeline

The ML component follows a complete data science workflow:

```text
Raw Dataset
     ↓
Data Exploration
     ↓
Data Cleaning
     ↓
Preprocessing
     ↓
Feature Engineering
     ↓
Train/Test Split
     ↓
Model Training
     ↓
Model Comparison
     ↓
Cross-Validation
     ↓
Feature Importance Analysis
     ↓
Final Model
     ↓
Model Saved
     ↓
FastAPI Prediction
```

### Current ML Work

* Dataset exploration
* Data preprocessing
* Feature preparation
* Model training
* Model comparison
* Cross-validation experiments
* Feature importance analysis
* Final model generation
* Test-set evaluation
* Integration of the trained model with the backend

---

# 📊 Input Features

| Feature          | Description                 |
| ---------------- | --------------------------- |
| Gender           | User gender                 |
| Age              | User age                    |
| Height           | Height in cm                |
| Weight           | Weight in kg                |
| Duration         | Workout duration in minutes |
| Heart Rate       | Heart rate during exercise  |
| Body Temperature | Body temperature in °C      |

The system processes these parameters and generates an estimated calorie
expenditure.

---

# ⚡ Backend

The backend is developed using **FastAPI**.

### Main responsibilities

* Receive prediction requests
* Validate user input
* Prepare ML features
* Generate calorie predictions
* Calculate BMI
* Store prediction results
* Retrieve workout history
* Provide API documentation through Swagger

### Main API endpoints

```text
GET  /
GET  /docs
POST /predict/calories
GET  /history
```

Swagger documentation is available at:

```text
http://127.0.0.1:8000/docs
```

---

# 🗄️ Database

FitGuard uses **SQLite** for storing workout prediction history.

The database stores information such as:

* Gender
* Age
* Height
* Weight
* Workout duration
* Heart rate
* Body temperature
* BMI
* Predicted calories
* Prediction timestamp

The database allows the application to retrieve previous predictions.

---

# 💻 Frontend

The frontend is developed using:

* React
* Vite
* Axios
* HTML
* CSS

### Current frontend functionality

* Workout input form
* User parameter collection
* API integration
* Calorie prediction
* BMI display
* Loading state
* Error handling
* Workout history retrieval
* Fitness-oriented user interface

---

# 🏗️ Technology Stack

## Frontend

```text
React
Vite
Axios
HTML
CSS
```

## Backend

```text
Python
FastAPI
Pydantic
SQLAlchemy
SQLite
```

## Machine Learning

```text
Python
Pandas
NumPy
Scikit-learn
Random Forest
XGBoost
```

## Development Tools

```text
VS Code
Jupyter Notebook
Git
GitHub
```

---

# 📁 Project Structure

```text
FitGuard/
│
├── backend/
│   ├── __pycache__/
│   ├── init.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   └── schemas.py
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── dataset/
│   ├── processed/
│   │   └── calories_processed.csv
│   │
│   ├── raw/
│   │   └── calories.csv
│   │
│   └── README.md
│
├── models/
│   ├── calorie_prediction/
│   │   └── random_forest.pkl
│   │
│   ├── final/
│   │   ├── fitguard_calorie_model.pkl
│   │   └── model_metadata.json
│   │
│   └── xgboost/
│       └── xgboost_calorie_model.pkl
│
├── notebooks/
│   ├── models/
│   └── 01_dataset_exploration.ipynb
│
├── research/
│
├── results/
│   ├── cross_validation_results.csv
│   └── model_comparison.csv
│
├── ml/
│   └── test.py
│
├── fitguard.db
├── requirements.txt
├── README.md
└── .gitignore
```

---

# 🔄 Example Prediction

Suppose a user enters:

```text
Gender: Male
Age: 25
Height: 175 cm
Weight: 70 kg
Duration: 30 minutes
Heart Rate: 110 BPM
Body Temperature: 40°C
```

The workflow is:

```text
User enters information
        ↓
React collects the values
        ↓
Axios sends POST request
        ↓
FastAPI receives the request
        ↓
Pydantic validates the data
        ↓
Features are prepared
        ↓
Trained ML model receives features
        ↓
Model predicts calorie expenditure
        ↓
BMI is calculated
        ↓
Prediction is stored in SQLite
        ↓
FastAPI returns the result
        ↓
React displays calories + BMI
```

Example response:

```json
{
  "predicted_calories": 250.5,
  "bmi": 22.86
}
```

*The numerical value above is only an example.*

---

# 📈 Model Evaluation

The project includes model evaluation using:

### Mean Absolute Error — MAE

Measures the average absolute difference between actual and predicted
calorie expenditure.

### Root Mean Squared Error — RMSE

Measures prediction error while giving greater weight to larger errors.

### R² Score

Measures how well the model explains the variation in the target variable.

### Cross-Validation

Used to evaluate model performance across multiple data splits.

### Feature Importance

Used to understand which input variables contribute most to the model's
predictions.

---

# 🧪 Model Development

Different machine learning approaches are explored and compared.

Current model-related files include:

```text
Random Forest
XGBoost
Final trained model
Model metadata
```

The selected production model is integrated with the FastAPI backend for
real-time inference.

---

# ▶️ How to Run

## 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd FitGuard
```

---

## 2. Create Python virtual environment

Windows:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.venv\Scripts\activate
```

---

## 3. Install backend dependencies

```powershell
pip install -r requirements.txt
```

---

## 4. Start FastAPI

From the project root:

```powershell
python -m uvicorn backend.main:app --reload
```

The API will run at:

```text
http://127.0.0.1:8000
```

Swagger:

```text
http://127.0.0.1:8000/docs
```

---

## 5. Start React frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

# 🧪 Testing the API

Open:

```text
http://127.0.0.1:8000/docs
```

Select:

```text
POST /predict/calories
```

Click:

```text
Try it out
```

Example request:

```json
{
  "gender": "male",
  "workout_type": "Running",
  "age": 25,
  "height": 175,
  "weight": 70,
  "duration": 30,
  "heart_rate": 110,
  "body_temp": 40
}
```

The API validates the request and returns the prediction.

---

# ✅ Current Development Status

## Completed

* [x] Dataset integration
* [x] Dataset exploration
* [x] Data preprocessing
* [x] Feature preparation
* [x] Machine learning model development
* [x] Model comparison
* [x] Cross-validation experiments
* [x] Feature importance analysis
* [x] Final trained model
* [x] Model evaluation
* [x] FastAPI backend
* [x] Pydantic request validation
* [x] Calorie prediction endpoint
* [x] BMI calculation
* [x] SQLite database
* [x] Workout prediction storage
* [x] Workout history endpoint
* [x] React frontend
* [x] Workout input form
* [x] Axios API integration
* [x] Prediction result display
* [x] History integration
* [x] Loading/error handling
* [x] Local end-to-end prediction workflow

---

# 🔜 Planned Features

The following features are planned for the next development stage.

## 🟢 High-Value Features

* [ ] Interactive analytics dashboard
* [ ] Calorie-burn trend charts
* [ ] Personal fitness progress tracking
* [ ] Daily calorie goals
* [ ] Weekly exercise goals
* [ ] Personalized fitness recommendations
* [ ] ML prediction explanation
* [ ] Advanced workout history and filtering
* [ ] Weight/BMI progress graphs
* [ ] Weekly/monthly reports

## 🔐 User Management

* [ ] User registration
* [ ] Login/logout
* [ ] Individual user accounts
* [ ] Password hashing
* [ ] User-specific workout history

## 🚀 Production Features

* [ ] Backend deployment
* [ ] Frontend deployment
* [ ] Production database
* [ ] Live API integration
* [ ] Final application testing

---

# 🎯 Project Objective

The main objective of FitGuard is to demonstrate how a machine learning
model can be integrated into a complete web application.

The project follows the complete pipeline:

```text
DATA
 ↓
DATA ANALYSIS
 ↓
MACHINE LEARNING
 ↓
MODEL EVALUATION
 ↓
MODEL DEPLOYMENT
 ↓
FASTAPI
 ↓
DATABASE
 ↓
REACT
 ↓
USER
```

---

# 🔮 Future Scope

Future versions of FitGuard can include:

* Wearable device integration
* Real-time fitness monitoring
* Personalized workout recommendations
* Advanced health analytics
* Mobile application
* Cloud deployment
* Explainable AI
* User-specific ML models
* Automated fitness reports
* Long-term fitness trend analysis

---

# ⚠️ Disclaimer

FitGuard is an academic and research-oriented machine learning project.

The calorie prediction generated by the system is an **estimate** and should
not be considered medical advice or an exact measurement of energy expenditure.

---

# 👨‍💻 Project Status

**Current Status:** Core ML + Backend + Database + Frontend implemented.

**Next Stage:** Personalization, analytics, authentication, visualization,
and production deployment.

---

## ⭐ FitGuard

**Machine Learning → Fitness Prediction → Full-Stack Application**

```
```
---

## 👨‍💻 Author

**Anurag Das**

B.Tech Computer Science & Engineering  
Maulana Abul Kalam Azad University of Technology (MAKAUT)

GitHub: https://github.com/me-anuragg

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project in accordance with
the terms of the license.

See the [LICENSE](LICENSE) file for the complete license terms.

---

⭐ If you find FitGuard useful, consider giving the repository a star!
