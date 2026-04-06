import React from "react";

function ContactInfoCard({ iconClass, title, text }) {
  return (
    <div className="box">
      <i className={iconClass}></i>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default ContactInfoCard;
