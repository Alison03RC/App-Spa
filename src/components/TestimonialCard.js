import React from "react";

function TestimonialCard({ imageSrc, imageAlt, text }) {
  return (
    <div className="testimonial bg-primary">
      <img src={imageSrc} alt={imageAlt} />
      <p>{text}</p>
    </div>
  );
}

export default TestimonialCard;
