import React from "react";

function FeatureCard({ title, description, imgSrc }) {
  return (
    <div className="card info-card">
      <div className="item-details">
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="btn btn-order-now btn-order-now-small">
          Order Now
        </button>
      </div>
      <img src={imgSrc} alt="" className="card-food-img" />
    </div>
  );
}

export default FeatureCard;
