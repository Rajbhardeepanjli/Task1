import React from "react";
import "../App.css";

const InputField = ({ label, name, type = "text", placeholder, value, onChange, required, max }) => {
  return (
    <div className="form-group">
      <label>{label}{required && " *"}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        max={max}
      />
    </div>
  );
};

export default InputField;
