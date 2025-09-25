import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Signup.css";

const Signup = () => {
  const navigate = useNavigate(); // React Router navigation

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  // Handle input changes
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
      const response = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Signup successful! Redirecting...");
        // Redirect to home/landing page after 1.5 seconds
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

  // Navigate to login page
  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="row w-100 h-100 m-0">
        <div className="col-12 d-flex shadow rounded-4 p-0 h-100 flex-column flex-md-row">

          {/* Left Side - Yellow Card */}
          <div
            className="d-flex flex-column justify-content-center align-items-center 
                       col-12 col-md-6 p-5 text-center yellow-card"
            style={{ backgroundColor: "#FFF2CC" }}
          >
            <h1 className="fw-bold mb-3">Come join us!</h1>
            <p className="mb-3">
              We’re excited to have you on board. With our <b>To-Do App</b> you
              can stay organized, manage tasks effortlessly, and never miss a
              deadline.
            </p>
            <p className="fw-semibold mb-4">Already have an account?</p>

            {/* Redirect to login */}
            <button
              className="btn btn-outline-dark px-4 rounded-pill d-flex align-items-center gap-2"
              onClick={goToLogin}
            >
              LOGIN <i className="bi bi-arrow-right-circle-fill"></i>
            </button>
          </div>

          {/* Right Side - White Card */}
          <div
            className="col-12 col-md-6 bg-white d-flex flex-column justify-content-center align-items-center p-5"
          >
            <h2 className="fw-bold mb-4">Create Account</h2>

            <form
              className="w-100"
              style={{ maxWidth: "420px" }}
              onSubmit={handleSubmit}
            >
              <div className="mb-3 input-group">
                <span className="input-group-text bg-white border-end-0 rounded-start-pill">
                  <i className="bi bi-person"></i>
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control border-start-0 rounded-end-pill"
                  placeholder="Name"
                  required
                />
              </div>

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
                SIGN UP
              </button>
            </form>

            {/* Show response message */}
            {message && <p className="mt-3">{message}</p>}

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
              or use your email for registration
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
