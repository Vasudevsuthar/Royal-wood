import React from "react";
import "./ValuesBanner.css";

const features = [
  "INDIVIDUALITY IN EACH PRODUCT",
  "LOVE FOR WORK AND FOR THE PRODUCTS WE PRODUCE",
  "MORE THAN JUSTIFYING EXPECTATIONS RESULTS",
  "WE DRAW, SKETCH, VISUALIZE",
  "PERSONAL APPROACH TO EACH CLIENT",
];

const ValuesBanner = () => {
  return (
    <section className="your-choice-section">
      <div className="features-list">
        {features.map((text, index) => (
          <div key={index} className="feature-item">
            <div className="feature-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="feature-text">{text}</div>
          </div>
        ))}
      </div>

      <div className="your-choice-right">
        <h1 className="your-choice-title">YOUR</h1>
        <h1 className="your-choice-title">CHOICE</h1>
        <button className="review-button">REVIEWS</button>
      </div>
    </section>
  );
};

export default ValuesBanner;
