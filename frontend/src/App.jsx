import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    gender: "male",
    workout_type: "Running",
    age: "",
    height: "",
    weight: "",
    duration: "",
    heart_rate: "",
    body_temp: "",
  });

  const [result, setResult] = useState(null);

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(false);

  const [historyLoading, setHistoryLoading] = useState(false);

  const [error, setError] = useState("");

  const [dailyGoal, setDailyGoal] = useState(500);
  const [profile, setProfile] = useState({
    name: "",
    fitnessGoal: "Weight Loss",
    currentWeight: "",
    targetWeight: "",
  });
  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile({
      ...profile,
      [name]: value,
    });
  };
  useEffect(() => {
    const savedProfile = localStorage.getItem("fitguard_profile");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);
  // ==========================================
  // LOAD WORKOUT HISTORY
  // ==========================================

  const loadHistory = async () => {
    try {
      setHistoryLoading(true);

      const response = await axios.get("http://127.0.0.1:8000/history");

      setHistory(response.data);
    } catch (err) {
      console.error("History error:", err);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Load history when application starts
  useEffect(() => {
    loadHistory();
  }, []);

  // ==========================================
  // HANDLE FORM INPUT
  // ==========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ==========================================
  // CALORIE PREDICTION
  // ==========================================

  const predictCalories = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict/calories",
        {
          gender: formData.gender,

          workout_type: formData.workout_type,

          age: Number(formData.age),

          height: Number(formData.height),

          weight: Number(formData.weight),

          duration: Number(formData.duration),

          heart_rate: Number(formData.heart_rate),

          body_temp: Number(formData.body_temp),
        },
      );
      setResult(response.data);
      await loadHistory();
      // Refresh history after a new prediction
      await loadHistory();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
          "Unable to connect to the FitGuard prediction service.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // DASHBOARD CALCULATIONS
  // ==========================================

  const totalCalories = history.reduce(
    (total, workout) => total + Number(workout.predicted_calories || 0),
    0,
  );
  const averageCalories =
    history.length > 0 ? totalCalories / history.length : 0;

  const highestCalories =
    history.length > 0
      ? Math.max(
          ...history.map((workout) => Number(workout.predicted_calories || 0)),
        )
      : 0;
  const averageCalories =
    history.length > 0 ? totalCalories / history.length : 0;

  const highestCalories =
    history.length > 0
      ? Math.max(
          ...history.map((workout) => Number(workout.predicted_calories || 0)),
        )
      : 0;
  const totalDuration = history.reduce(
    (total, workout) => total + Number(workout.duration || 0),
    0,
  );

  const averageBMI =
    history.length > 0
      ? history.reduce(
          (total, workout) => total + Number(workout.bmi || 0),
          0,
        ) / history.length
      : 0;
  const chartData = history
    .slice()
    .reverse()
    .map((workout, index) => ({
      workout: `Workout ${index + 1}`,
      calories: Number(workout.predicted_calories || 0),
    }));
  // ==========================================
  // WEEKLY ANALYTICS
  // ==========================================

  const weeklyStats = useMemo(() => {
    const stats = {};

    history.forEach((workout) => {
      if (!workout.created_at) {
        return;
      }

      const date = new Date(workout.created_at);

      const weekStart = new Date(date);

      const day = weekStart.getDay();

      const difference = day === 0 ? 6 : day - 1;

      weekStart.setDate(weekStart.getDate() - difference);

      const weekKey = weekStart.toISOString().split("T")[0];

      if (!stats[weekKey]) {
        stats[weekKey] = {
          calories: 0,
          duration: 0,
          workouts: 0,
        };
      }

      stats[weekKey].calories += Number(workout.predicted_calories || 0);

      stats[weekKey].duration += Number(workout.duration || 0);

      stats[weekKey].workouts += 1;
    });

    return Object.entries(stats)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .map(([week, data]) => ({
        week,

        calories: Number(data.calories.toFixed(2)),

        duration: data.duration,

        workouts: data.workouts,
      }));
  }, [history]);
  const today = new Date().toISOString().split("T")[0];

  const todayCalories = history
    .filter((workout) => {
      if (!workout.created_at) return false;

      return workout.created_at.startsWith(today);
    })
    .reduce(
      (total, workout) => total + Number(workout.predicted_calories || 0),
      0,
    );

  const progressPercentage =
    dailyGoal > 0 ? Math.min((todayCalories / dailyGoal) * 100, 100) : 0;
  return (
    <div className="app">
      {/* ==========================================
          NAVBAR
      ========================================== */}

      <header className="navbar">
        <div className="logo">
          <span>🔥</span>
          FitGuard
        </div>

        <div className="nav-status">ML Fitness Tracker</div>
      </header>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <main className="container">
        {/* ==========================================
    USER PROFILE
========================================== */}

        <section className="profile-section">
          <div className="profile-header">
            <div>
              <p className="eyebrow">PERSONAL FITNESS PROFILE</p>

              <h2>Your Fitness Profile</h2>

              <p>
                Set your personal fitness information to personalize your
                FitGuard dashboard.
              </p>
            </div>
          </div>

          <div className="profile-grid">
            {/* NAME */}

            <div className="input-group">
              <label>Name</label>

              <input
                type="text"
                name="name"
                placeholder="e.g. Anurag"
                value={profile.name}
                onChange={handleProfileChange}
              />
            </div>

            {/* FITNESS GOAL */}

            <div className="input-group">
              <label>Fitness Goal</label>

              <select
                name="fitnessGoal"
                value={profile.fitnessGoal}
                onChange={handleProfileChange}
              >
                <option value="Weight Loss">Weight Loss</option>

                <option value="Weight Gain">Weight Gain</option>

                <option value="Muscle Building">Muscle Building</option>

                <option value="General Fitness">General Fitness</option>

                <option value="Endurance">Endurance</option>
              </select>
            </div>

            {/* CURRENT WEIGHT */}

            <div className="input-group">
              <label>Current Weight (kg)</label>

              <input
                type="number"
                name="currentWeight"
                placeholder="e.g. 70"
                value={profile.currentWeight}
                onChange={handleProfileChange}
              />
            </div>

            {/* TARGET WEIGHT */}

            <div className="input-group">
              <label>Target Weight (kg)</label>

              <input
                type="number"
                name="targetWeight"
                placeholder="e.g. 65"
                value={profile.targetWeight}
                onChange={handleProfileChange}
              />
            </div>
            <button
              type="button"
              className="save-profile-button"
              onClick={() => {
                localStorage.setItem(
                  "fitguard_profile",
                  JSON.stringify(profile),
                );

                alert("Profile saved successfully!");
              }}
            >
              Save Profile
            </button>
          </div>
        </section>
        {/* ==========================================
            HERO
        ========================================== */}

        <section className="hero">
          <div>
            <p className="eyebrow">MACHINE LEARNING FITNESS SYSTEM</p>

            <h1>
              Train smarter.
              <br />
              <span>Track better.</span>
            </h1>

            <p className="hero-text">
              Estimate your calorie expenditure using a machine learning model
              trained on exercise and physiological data.
            </p>
          </div>

          <div className="hero-card">
            <div className="hero-icon">🏃</div>

            <h3>ML-Powered Prediction</h3>

            <p>Personalized calorie estimation based on your workout data.</p>
          </div>
        </section>

        {/* ==========================================
            WORKOUT INPUT + RESULT
        ========================================== */}

        <section className="dashboard">
          {/* INPUT FORM */}

          <div className="form-card">
            <div className="card-heading">
              <div>
                <h2>Workout Details</h2>

                <p>Enter your exercise information</p>
              </div>
            </div>

            <form onSubmit={predictCalories}>
              <div className="form-grid">
                {/* WORKOUT TYPE */}

                <div className="input-group">
                  <label>Workout Type</label>

                  <select
                    name="workout_type"
                    value={formData.workout_type}
                    onChange={handleChange}
                  >
                    <option value="Running">Running</option>
                    <option value="Walking">Walking</option>
                    <option value="Cycling">Cycling</option>
                    <option value="Swimming">Swimming</option>
                    <option value="Weight Training">Weight Training</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                {/* GENDER */}
                {/* WORKOUT TYPE */}

                <div className="input-group">
                  <label>Workout Type</label>

                  <select
                    name="workout_type"
                    value={formData.workout_type}
                    onChange={handleChange}
                  >
                    <option value="Running">🏃 Running</option>

                    <option value="Walking">🚶 Walking</option>

                    <option value="Cycling">🚴 Cycling</option>

                    <option value="Strength Training">
                      🏋️ Strength Training
                    </option>

                    <option value="HIIT">🔥 HIIT</option>

                    <option value="Swimming">🏊 Swimming</option>

                    <option value="Yoga">🧘 Yoga</option>

                    <option value="Other">💪 Other</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Gender</label>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="male">Male</option>

                    <option value="female">Female</option>
                  </select>
                </div>

                {/* AGE */}

                <div className="input-group">
                  <label>Age</label>

                  <input
                    type="number"
                    name="age"
                    placeholder="e.g. 25"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* HEIGHT */}

                <div className="input-group">
                  <label>Height (cm)</label>

                  <input
                    type="number"
                    name="height"
                    placeholder="e.g. 175"
                    value={formData.height}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* WEIGHT */}

                <div className="input-group">
                  <label>Weight (kg)</label>

                  <input
                    type="number"
                    name="weight"
                    placeholder="e.g. 70"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* DURATION */}

                <div className="input-group">
                  <label>Exercise Duration (min)</label>

                  <input
                    type="number"
                    name="duration"
                    placeholder="e.g. 30"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* HEART RATE */}

                <div className="input-group">
                  <label>Heart Rate (BPM)</label>

                  <input
                    type="number"
                    name="heart_rate"
                    placeholder="e.g. 110"
                    value={formData.heart_rate}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* BODY TEMPERATURE */}

                <div className="input-group full-width">
                  <label>Body Temperature (°C)</label>

                  <input
                    type="number"
                    step="0.1"
                    name="body_temp"
                    placeholder="e.g. 40"
                    value={formData.body_temp}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* BUTTON */}

              <button
                className="predict-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "Predicting..." : "🔥 Predict Calories"}
              </button>
            </form>

            {/* ERROR */}

            {error && <div className="error-message">{error}</div>}
          </div>

          {/* RESULT */}

          <div className="result-card">
            {!result ? (
              <div className="empty-result">
                <div className="result-icon">🔥</div>

                <h2>Your Prediction</h2>

                <p>
                  Enter your workout details and FitGuard's ML model will
                  estimate your calorie expenditure.
                </p>
              </div>
            ) : (
              <div className="prediction-result">
                <p className="result-label">ESTIMATED CALORIES</p>

                <div className="calorie-value">
                  {Number(result.predicted_calories).toFixed(2)}
                </div>

                <p className="unit">kcal burned</p>

                <div className="bmi-result">
                  <span>BMI</span>

                  <strong>{Number(result.bmi).toFixed(2)}</strong>
                </div>

                <div className="success-message">
                  ✓ Prediction generated by FitGuard ML
                </div>
              </div>
            )}
          </div>
        </section>
        {/* ==========================================
    DAILY CALORIE GOAL
========================================== */}

        <section className="goal-section">
          <div className="goal-header">
            <div>
              <p className="eyebrow">DAILY FITNESS GOAL</p>

              <h2>Calorie Burn Progress</h2>

              <p>Track your progress toward today's calorie-burn target.</p>
            </div>

            <div className="goal-input">
              <label>Daily Goal (kcal)</label>

              <input
                type="number"
                min="1"
                value={dailyGoal}
                onChange={(event) => setDailyGoal(Number(event.target.value))}
              />
            </div>
          </div>

          <div className="goal-progress">
            <div className="goal-progress-top">
              <span>🔥 {todayCalories.toFixed(2)} kcal burned</span>

              <strong>{dailyGoal} kcal goal</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />
            </div>

            <div className="progress-bottom">
              <span>{progressPercentage.toFixed(0)}% completed</span>

              {todayCalories >= dailyGoal ? (
                <span className="goal-complete">✓ Daily goal achieved</span>
              ) : (
                <span>
                  {(dailyGoal - todayCalories).toFixed(2)} kcal remaining
                </span>
              )}
            </div>
          </div>
        </section>
        {/* ==========================================
            FITNESS DASHBOARD
        ========================================== */}

        <section className="stats-section">
          <div className="section-title">
            <p className="eyebrow">FITNESS ANALYTICS</p>

            <h2>Your Workout Dashboard</h2>

            <p>Track your exercise performance and calorie expenditure.</p>
          </div>

          {/* STAT CARDS */}

          <div className="stats-grid">
            {/* TOTAL CALORIES */}

            <div className="stat-card">
              <div className="stat-icon">🔥</div>

              <div>
                <p>Total Calories</p>

                <h3>{totalCalories.toFixed(2)}</h3>

                <span>kcal burned</span>
              </div>
            </div>

            {/* WORKOUTS */}

            <div className="stat-card">
              <div className="stat-icon">🏋️</div>

              <div>
                <p>Total Workouts</p>

                <h3>{history.length}</h3>

                <span>sessions recorded</span>
              </div>
            </div>

            {/* EXERCISE TIME */}

            <div className="stat-card">
              <div className="stat-icon">⏱️</div>

              <div>
                <p>Exercise Time</p>

                <h3>{totalDuration}</h3>

                <span>minutes</span>
              </div>
            </div>

            {/* BMI */}

            <div className="stat-card">
              <div className="stat-icon">⚖️</div>

              <div>
                <p>Average BMI</p>

                <h3>{averageBMI ? averageBMI.toFixed(2) : "0.00"}</h3>

                <span>across workouts</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📈</div>

              <div>
                <p>Average Calories</p>

                <h3>{averageCalories.toFixed(2)}</h3>

                <span>kcal per workout</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🏆</div>

              <div>
                <p>Highest Burn</p>

                <h3>{highestCalories.toFixed(2)}</h3>

                <span>kcal in one workout</span>
              </div>
            </div>
          </div>
          {/* ==========================================
    WEEKLY ANALYTICS
========================================== */}

          <div className="weekly-analytics">
            <div className="analytics-heading">
              <div>
                <p className="eyebrow">PERFORMANCE ANALYTICS</p>

                <h2>Weekly Workout Summary</h2>

                <p>
                  Track your workout activity and calorie expenditure over time.
                </p>
              </div>
            </div>

            {weeklyStats.length === 0 ? (
              <div className="analytics-empty">
                Complete workouts to generate weekly analytics.
              </div>
            ) : (
              <div className="weekly-grid">
                {weeklyStats.map((week) => (
                  <div className="weekly-card" key={week.week}>
                    <div className="weekly-card-top">
                      <span>📅</span>

                      <strong>Week of {week.week}</strong>
                    </div>

                    <div className="weekly-value">
                      {week.calories.toFixed(2)}

                      <small>kcal</small>
                    </div>

                    <div className="weekly-details">
                      <span>🏋️ {week.workouts} workouts</span>

                      <span>⏱️ {week.duration} min</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* ==========================================
    CALORIE TREND
========================================== */}

          <section className="chart-card">
            <div className="chart-header">
              <div>
                <p className="eyebrow">PERFORMANCE TREND</p>

                <h2>Calorie Burn Trend</h2>

                <p>Calories burned across your recorded workouts.</p>
              </div>
            </div>

            {chartData.length === 0 ? (
              <div className="chart-empty">
                Complete a workout to see your calorie trend.
              </div>
            ) : (
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart
                    data={chartData}
                    margin={{
                      top: 10,
                      right: 20,
                      left: 10,
                      bottom: 10,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="workout" />

                    <YAxis />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="calories"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
          {/* ==========================================
              WORKOUT HISTORY
          ========================================== */}

          <div className="history-card">
            <div className="history-header">
              <div>
                <h2>Workout History</h2>

                <p>Your recent ML predictions</p>
              </div>

              <button className="refresh-button" onClick={loadHistory}>
                ↻ Refresh
              </button>
            </div>

            {historyLoading ? (
              <div className="history-empty">Loading workout history...</div>
            ) : history.length === 0 ? (
              <div className="history-empty">
                <div>🏃</div>

                <p>No workouts recorded yet.</p>
              </div>
            ) : (
              <div className="history-table-container">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>ID</th>

                      <th>Gender</th>

                      <th>Age</th>

                      <th>Duration</th>

                      <th>Heart Rate</th>

                      <th>BMI</th>

                      <th>Calories</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map((workout) => (
                      <tr key={workout.id}>
                        <td>#{workout.id}</td>

                        <td>{workout.gender}</td>

                        <td>{workout.age}</td>

                        <td>{workout.duration} min</td>

                        <td>{workout.heart_rate} BPM</td>

                        <td>{Number(workout.bmi).toFixed(2)}</td>

                        <td className="calories-cell">
                          {Number(workout.predicted_calories).toFixed(2)} kcal
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* WORKOUT HISTORY */}

        <section className="history-section">
          <div className="history-header">
            <div>
              <p className="eyebrow">YOUR ACTIVITY</p>
              <h2>Workout History</h2>
              <p>View your previous calorie predictions.</p>
            </div>

            <button
              className="refresh-history"
              onClick={loadHistory}
              disabled={historyLoading}
            >
              {historyLoading ? "Loading..." : "↻ Refresh"}
            </button>
          </div>

          {history.length === 0 ? (
            <div className="empty-history">
              <h3>No workout history yet</h3>
              <p>
                Your calorie predictions will appear here after completing a
                workout.
              </p>
            </div>
          ) : (
            <div className="history-table-wrapper">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Workout</th>
                    <th>Age</th>
                    <th>Weight</th>
                    <th>Duration</th>
                    <th>Heart Rate</th>
                    <th>BMI</th>
                    <th>Calories</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td>{item.workout_type || "Other"}</td>
                      <td>{item.age}</td>
                      <td>{item.weight} kg</td>
                      <td>{item.duration} min</td>
                      <td>{item.heart_rate} BPM</td>
                      <td>{item.bmi}</td>
                      <td className="history-calories">
                        {item.predicted_calories} kcal
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* ==========================================
          FOOTER
      ========================================== */}

      <footer>FitGuard • Machine Learning Fitness Tracker</footer>
    </div>
  );
}

export default App;
