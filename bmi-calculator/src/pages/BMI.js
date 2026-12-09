
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0 ||
        !Number.isFinite(h) || !Number.isFinite(w)) {
      setError("Please enter valid height and weight.");
      return;
    }

    if (h < 50 || h > 300 || w < 2 || w > 500) {
      setError("Please enter realistic height and weight values.");
      return;
    }

    setError("");

    navigate(
      `/result?height=${h}&weight=${w}`
    );
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>

        <label>Height (cm)</label>

        <input
          type="number"
          placeholder="Enter height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          step="any"
          required
        />

        <label>Weight (kg)</label>

        <input
          type="number"
          placeholder="Enter weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          step="any"
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Calculate BMI
        </button>

      </form>
    </div>
  );
}

export default BMI;
