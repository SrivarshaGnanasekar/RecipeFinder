import React, { useState } from "react";
import axios from "axios";
import bgImage from "../assets/back.jpg"; // ✅ Use your background image

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const resp = await axios.post(
        `${import.meta.env.VITE_API_BASE || "http://localhost:5000"}/api/auth/login`,
        { email, password }
      );
      localStorage.setItem("token", resp.data.token);
      localStorage.setItem("user", JSON.stringify(resp.data.user));
      window.location = "/";
    } catch (err) {
      alert(err?.response?.data?.message || "Login error");
    }
  }

  return (
    <div className="login-page">
      <div className="overlay d-flex justify-content-center align-items-center vh-100">
        <div className="card login-card shadow-lg p-4 rounded-4">
          {/* Logo */}
          <div className="text-center mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
              alt="Recipe Finder Logo"
              style={{ height: "60px" }}
            />
            <h3 className="mt-2 fw-bold text-white">Recipe Finder</h3>
          </div>

          {/* Form */}
          <form onSubmit={submit}>
            <label className="form-label fw-semibold text-white">Email</label>
            <input
              type="email"
              className="form-control mb-3 shadow-sm rounded"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="form-label fw-semibold text-white">Password</label>
            <input
              type="password"
              className="form-control mb-3 shadow-sm rounded"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="btn btn-primary w-100 fw-semibold shadow-sm">
              Login
            </button>
          </form>

          <p className="text-center mt-3 text-light small">
            Don't have an account?{" "}
            <a href="/register" className="text-decoration-none text-warning">
              Register here
            </a>
          </p>
        </div>
      </div>

      {/* ✅ Styles */}
      <style>{`
        .login-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        .login-card {
          max-width: 400px;
          width: 100%;
          background: rgba(33, 37, 41, 0.85);
          backdrop-filter: blur(12px);
          border: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .login-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.25);
        }

        .form-control:focus {
          box-shadow: 0 0 5px rgba(255,255,255,0.5);
          border-color: #ffc107;
        }

        .btn-primary {
          background: #ffc107;
          border-color: #ffc107;
          color: #212529;
          font-weight: 600;
        }

        .btn-primary:hover {
          background: #e0a800;
          border-color: #e0a800;
        }

        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
        }
      `}</style>
    </div>
  );
}
