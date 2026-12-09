
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>BMI Calculator</h1>

      <h2>Welcome to BMI Calculator</h2>

      <p>
        Calculate your Body Mass Index using your
        height and weight.
      </p>

      <Link to="/bmi" className="btn">
        Start Calculation
      </Link>
    </div>
  );
}

export default Home;
