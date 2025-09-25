import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Login.css";

const Login = () => {
  const navigate = useNavigate(); // React Router navigation

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Login successful! Redirecting...");
        // Save token if backend sends it
       
          localStorage.setItem("token", data.token);
          console.log(localStorage.getItem("token"))
        // Redirect to dashboard after 1.5 seconds to show message
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      setMessage("⚠️ Something went wrong. Try again later.");
    }
  };

  // Navigate to Signup page
  const goToSignup = () => {
    navigate("/signup");
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="row w-100 m-0 h-auto h-md-100">
        <div className="col-12 d-flex shadow rounded-4 p-0 flex-column flex-md-row">

          {/* Left Side - Login Form */}
          <div className="col-12 col-md-6 bg-white d-flex flex-column justify-content-center align-items-center p-5">
            <h2 className="fw-bold mb-4">Login</h2>

            <form
              className="w-100"
              style={{ maxWidth: "420px" }}
              onSubmit={handleSubmit}
            >
              {/* Email */}
              <div className="mb-3 input-group">
                <span className="input-group-text bg-white border-end-0 rounded-start-pill">
                  <i className="bi bi-envelope"></i>
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control border-start-0 rounded-end-pill"
                  placeholder="Email"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3 input-group">
                <span className="input-group-text bg-white border-end-0 rounded-start-pill">
                  <i className="bi bi-lock"></i>
                </span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control border-start-0 rounded-end-pill"
                  placeholder="Password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn w-100 rounded-pill text-black d-flex justify-content-center align-items-center gap-2"
                style={{ backgroundColor: "#FFF2CC" }}
              >
                LOGIN
              </button>
            </form>

            {/* Show API response */}
            {message && <p className="mt-3">{message}</p>}

            {/* Social Buttons */}
            <div className="d-flex gap-2 mt-4">
              <button className="btn btn-outline-secondary rounded-circle">
                <i className="bi bi-google"></i>
              </button>
              <button className="btn btn-outline-secondary rounded-circle">
                <i className="bi bi-facebook"></i>
              </button>
              <button className="btn btn-outline-secondary rounded-circle">
                <i className="bi bi-github"></i>
              </button>
              <button className="btn btn-outline-secondary rounded-circle">
                <i className="bi bi-linkedin"></i>
              </button>
            </div>

            <p className="text-muted small mt-3">
              or login with your social account
            </p>
          </div>

          {/* Right Side - Welcome Card */}
          <div className="login-yellow-card d-flex flex-column justify-content-center align-items-center col-12 col-md-6 p-5 text-center">
            <h1 className="fw-bold mb-3">Welcome Back!</h1>
            <p className="mb-3">
              We’re glad to see you again. Continue using our <b>To-Do App</b> to
              manage tasks, stay productive, and hit your goals!
            </p>
            <p className="fw-semibold mb-4">Don’t have an account?</p>

            <button
              className="btn btn-outline-dark px-4 rounded-pill d-flex align-items-center gap-2"
              onClick={goToSignup} // Navigate to Signup page
            >
              <i className="bi bi-arrow-left-circle-fill"></i> SIGN UP
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
