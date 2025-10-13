import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import bgImage from "../assets/back.jpg"; // use your image path

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const baseUrl = import.meta.env.VITE_API_BASE || "http://localhost:5000";
  const headers = { Authorization: `Bearer ${token}` };

  // Load favorites
  const loadFavorites = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${baseUrl}/api/favorites`, { headers });
      setFavorites(res.data);
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to load favorites.");
    } finally {
      setLoading(false);
    }
  };

  // Remove favorite
  const removeFavorite = async (_id) => {
    if (!token) return alert("Please login to remove favorites!");
    try {
      await axios.delete(`${baseUrl}/api/favorites/${_id}`, { headers });
      setFavorites(favorites.filter((f) => f._id !== _id));
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to remove favorite.");
    }
  };

  useEffect(() => {
    if (token) loadFavorites();
  }, [token]);

  if (!token)
    return (
      <div className="text-center mt-5 text-white">
        🔒 Please login to view your favorites.
      </div>
    );

  return (
    <div className="favorites-page">
      <div className="overlay">
        <div className="container py-5">
          <h3 className="text-center mb-4 fw-bold text-black">
            ⭐ Your Favorite Recipes
          </h3>

          {error && <div className="alert alert-danger text-center">{error}</div>}

          {loading ? (
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: "200px" }}
            >
              <div className="spinner-border text-warning" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center text-light mt-5">
              <i className="bi bi-heart fs-1 mb-3"></i>
              <p>No favorites yet. Browse recipes and add some ❤️</p>
            </div>
          ) : (
            <div className="row g-4 justify-content-center">
              {favorites.map((f) => (
                <div key={f._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="recipe-card rounded-4 overflow-hidden shadow-lg">
                    <div className="card-img-wrapper">
                      <img src={f.thumb} alt={f.title} className="recipe-img" />
                    </div>
                    <div className="p-3 d-flex flex-column">
                      <h5 className="text-dark text-truncate mb-2">{f.title}</h5>
                      <div className="d-flex justify-content-between">
                        <Link
                          to={`/recipes/${f.recipeId}`}
                          className="btn btn-warning fw-bold btn-sm me-2"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => removeFavorite(f._id)}
                          className="btn btn-danger fw-bold btn-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ✅ FULL-SCREEN BACKGROUND STYLING */}
      <style>{`
        .favorites-page {
          position: relative;
          min-height: 100vh;
          width: 100%;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed; /* keeps it full-screen while scrolling */
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }

       

        .recipe-card {
          background: rgba(255, 255, 255, 0.92);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: none;
        }

        .recipe-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.25);
        }

        .card-img-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
        }

        .recipe-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .recipe-card:hover .recipe-img {
          transform: scale(1.05);
        }

        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
          background: none;
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}
