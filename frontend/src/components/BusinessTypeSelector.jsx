import React from "react";
import "../App.css";

const BusinessTypeSelector = ({ selected, onSelect }) => {
  const types = [
    { label: "Salon", icon: "💇‍♀️" },
    { label: "Spa", icon: "🧖‍♀️" },
    { label: "Wellness Center", icon: "🧘‍♀️" },
  ];

  return (
    <div className="business-type">
      {types.map((type) => (
        <div
          key={type.label}
          className={`business-option ${
            selected === type.label ? "active" : ""
          }`}
          onClick={() => onSelect(type.label)}
        >
          <span role="img" aria-label={type.label}>
            {type.icon}
          </span>
          <p>{type.label}</p>
        </div>
      ))}
    </div>
  );
};

export default BusinessTypeSelector;
