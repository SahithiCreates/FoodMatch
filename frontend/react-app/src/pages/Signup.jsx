import { useState } from "react";
import { signup } from "../apis";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "DONOR"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const data = await signup(form);

      // store auth
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: data._id,
          name: data.name,
          email: data.email,
          role: data.role
        })
      );

      navigate("/dashboard");

    } catch (err) {
      alert(err.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-circle"></div>
      
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join FoodMatch to make an impact</p>
        </div>

        <form className="auth-form" onSubmit={handleSignup}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              name="name" 
              className="form-input"
              placeholder="John Doe" 
              onChange={handleChange} 
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              name="email" 
              type="email"
              className="form-input"
              placeholder="name@example.com" 
              onChange={handleChange} 
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Account Type</label>
            <select name="role" className="form-input form-select" onChange={handleChange}>
              <option value="DONOR">Donor (Give Food)</option>
              <option value="NGO">NGO (Receive Food)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              name="password" 
              type="password" 
              className="form-input"
              placeholder="••••••••" 
              onChange={handleChange} 
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Sign Up
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login" className="auth-link">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;