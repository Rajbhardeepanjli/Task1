import React, { useState } from "react";
import BusinessTypeSelector from "./BusinessTypeSelector";
import InputField from "./InputField";
import "../App.css";

const BusinessForm = () => {
  const [formData, setFormData] = useState({
    businessType: "",
    cityName: "",
    venues: "",
    phone: "",
  });

  const [responseData, setResponseData] = useState(null); // to show backend response

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.businessType) {
      alert("Please select a business type!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/data/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("Backend response:", result);
      setResponseData(result);
      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Failed to submit form. Check console for details.");
    }
  };

  return (
    <div className="form-container">
      <h2>Business Listing</h2>
      <p className="subtitle">Register your Beauty & Wellness Business</p>

      <form onSubmit={handleSubmit}>
        <label className="label">Select Business Type *</label>
        <BusinessTypeSelector
          selected={formData.businessType}
          onSelect={(type) => setFormData({ ...formData, businessType: type })}
        />

        <InputField
          label="City Name"
          name="cityName"
          placeholder="Enter city name"
          value={formData.cityName}
          onChange={handleChange}
          required
        />

        <InputField
          label="Number of Venues"
          name="venues"
          type="number"
          placeholder="Enter no of venues (max 60)"
          value={formData.venues}
          onChange={handleChange}
          required
          max="60"
        />

        <InputField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn">
          📋 Submit Business Listing
        </button>
      </form>

      {responseData && (
        <div className="response-box">
          {/* <h3>Response from backend:</h3> */}
          {/* <pre>{JSON.stringify(responseData, null, 2)}</pre> */}
        </div>
      )}
    </div>
  );
};

export default BusinessForm;
