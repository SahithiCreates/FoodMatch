import React, { useState } from "react";
import { createDonation } from "../apis";
import { useNavigate } from "react-router-dom";

const CreateDonation = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    foodName: "",
    quantity: "",
    description: "",
    location: "",
    expiryTime: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createDonation(form);
      alert("Donation created successfully");
      navigate("/my-donations");
    } catch (err) {
      alert("Failed to create donation");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-circle"></div>
      <div className="auth-card" style={{ maxWidth: "600px", marginTop: "40px", marginBottom: "40px" }}>
        <div className="auth-header">
          <h2 className="auth-title">Create Donation</h2>
          <p className="auth-subtitle">List your surplus food to help others in need.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Food Name</label>
            <input
              className="form-input"
              name="foodName"
              placeholder="e.g. 10 Loaves of Bread"
              value={form.foodName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Quantity(In numbers)</label>
            <input
              className="form-input"
              name="quantity"
              placeholder="e.g. 5 kg, 10 meals"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Location (Pickup)</label>
            <input
              className="form-input"
              name="location"
              placeholder="e.g. 123 Main St"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Expiry Time</label>
            <input
              className="form-input"
              type="datetime-local"
              name="expiryTime"
              value={form.expiryTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <textarea
              className="form-input"
              name="description"
              placeholder="Any additional details..."
              value={form.description}
              onChange={handleChange}
              style={{ minHeight: "100px", resize: "vertical" }}
            />
          </div>

          <button className="btn btn-primary btn-block" type="submit" style={{ marginTop: "20px" }}>
            Create Donation
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateDonation;