// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { saveTokens } from "../api";
import { useCart } from "../context/CartContext";
import "./Login.css";


const Login = ({ setAuth }) => {
  const [activeTab, setActiveTab] = useState("login");
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { fetchCart } = useCart();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // ----------- LOGIN HANDLER -----------
  const handleLogin = async () => {
    if (!validateEmail(form.email) || !form.password) {
      return setMessage("Invalid email or password");
    }
    try {
      const res = await api.post("login/", {
        username: form.email,
        password: form.password,
      });

      saveTokens(res.data.access, res.data.refresh);

      // ✅ fetch cart immediately after login
      await fetchCart();  // fetchCart comes from CartContext
      setAuth(true);

      setMessage("Login successful!");

      navigate("/"); // ✅ no full reload
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setMessage("Login failed. Check credentials.");
    }
  };

  // ----------- REGISTER HANDLER -----------
  const handleRegister = async () => {
    if (!validateEmail(form.email)) return setMessage("Invalid email");
    if (form.password.length < 6)
      return setMessage("Password must be 6+ characters");
    if (form.password !== form.confirmPassword)
      return setMessage("Passwords do not match");
    if (!form.agree)
      return setMessage("You must agree to Terms & Privacy");

    try {
      await api.post("register/", {
        email: form.email,
        password: form.password,
      });
      setMessage("Registered! Please login.");
      setActiveTab("login");
    } catch (err) {
      console.error("Registration error:", err.response?.data || err.message);
      setMessage("Registration failed.");
    }
  };

  return (
    <div className="auth-container">
      <div className="tabs">
        <button
          className={activeTab === "login" ? "active" : ""}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={activeTab === "register" ? "active" : ""}
          onClick={() => setActiveTab("register")}
        >
          Register
        </button>
      </div>

      {activeTab === "login" && (
        <div className="form-box">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          <div className="forgot">Forget Password?</div>
          <button className="btn" onClick={handleLogin}>
            Login
          </button>
          <div className="divider">Or</div>
          <button className="btn google">Continue with Google</button>
          <p>
            Don’t have an account?{" "}
            <span onClick={() => setActiveTab("register")}>Register</span>
          </p>
        </div>
      )}

      {activeTab === "register" && (
        <div className="form-box">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <div className="checkbox">
            <input
              type="checkbox"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            <span>
              I have read and agreed to Terms and Conditions and Privacy Policy
            </span>
          </div>
          <button className="btn" onClick={handleRegister}>
            Register
          </button>
        </div>
      )}

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Login;
