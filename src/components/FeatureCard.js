import React from "react";

function FeatureCard({ iconClass, title, description, className }) {
  return (
    <div className={`box ${className}`}>
      <i className={iconClass}></i>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;
