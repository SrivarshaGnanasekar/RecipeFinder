import React, { useEffect, useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top shadow-sm px-3 ${
          scrolled ? "scrolled" : "top-nav"
        }`}
      >
        <div className="container-fluid">
          {/* Brand */}
          <Link className="navbar-brand fw-bold" to="/">
            🍴 Recipe Finder
          </Link>

          {/* Menu */}
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              {user && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/favorites">Favorites</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/upload">Add Recipe</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/my-recipes">User Recipes</Link>
                  </li>
                </>
              )}
            </ul>

            {/* Right Side Auth Buttons */}
            <div className="d-flex">
              {user ? (
                <>
                  <span className="me-3 align-self-center text-white">
                    Hi, {user.name}
                  </span>
                  <button
                    className="btn btn-outline-light btn-sm"
                    onClick={() => {
                      localStorage.removeItem("token");
                      localStorage.removeItem("user");
                      navigate("/");
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-light me-2">Login</Link>
                  <Link to="/register" className="btn btn-light text-primary fw-bold">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer below navbar */}
      <div style={{ height: "70px" }}></div>

      <style>{`
        .navbar {
          transition: background-color 0.4s ease, padding 0.3s ease;
        }
        .top-nav {
          background: linear-gradient(90deg, #0d6efd, #ae10f2ff);
          padding: 1rem 0;
        }
        .scrolled {
          background-color: #212529;
          padding: 0.6rem 0;
        }
        .navbar-brand, .nav-link {
          color: #fff !important;
          text-shadow: 0 1px 2px rgba(0,0,0,0.3);
          transition: color 0.3s ease;
        }
        .navbar-brand:hover, .nav-link:hover {
          color: #ffc107 !important;
        }
        .btn-outline-light {
          color: #fff;
          border-color: #fff;
        }
        .btn-outline-light:hover {
          color: #212529;
          background-color: #ffc107;
          border-color: #ffc107;
        }
        .btn-light {
          background-color: #fff;
          color: #0d6efd;
          border-radius: 0.3rem;
        }
        .btn-light:hover {
          background-color: #e0e0e0;
          color: #0d6efd;
        }
      `}</style>
    </>
  );
}
