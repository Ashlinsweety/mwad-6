
import React from "react";
import { useLocation, Link } from "react-router-dom";

function Result() {
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  if (
    !params.has("height") ||
    !params.has("weight") ||
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height < 50 || height > 300 ||
    weight < 2 || weight > 500
  ) {
    return (
      <div className="result">
        <h2>Invalid Input</h2>
        <p>Please enter your height and weight again.</p>
        <Link to="/bmi" className="btn">
          Go Back
        </Link>
      </div>
    );
  }

  // Convert height from cm to metres
  const heightInMetres = height / 100;

  // BMI Formula
  const bmi = weight / (heightInMetres * heightInMetres);

  // Find BMI category
  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="result">

      <h1>Your BMI Result</h1>

      <h2>{bmi.toFixed(2)}</h2>

      <h3>{category}</h3>

      <p>Height: {height} cm</p>

      <p>Weight: {weight} kg</p>

      <Link to="/bmi" className="btn">
        Calculate Again
      </Link>

      <br /><br />

      <Link to="/" className="home-link">
        Go to Home
      </Link>

    </div>
  );
}

export default Result;
