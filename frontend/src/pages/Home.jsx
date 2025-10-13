import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import bgImage from "../assets/back.jpg"; // ✅ Add your background image

const ingredientSuggestions = [
  "chicken", "tomato", "onion", "garlic", "potato",
  "beef", "carrot", "cheese", "egg", "rice"
];

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [diet, setDiet] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const baseUrl = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseUrl}/api/recipes/search`, {
        params: {
          ingredients: ingredients.replace(/,\s*$/, ""),
          cuisine,
          diet,
        },
      });
      console.log("Search results:", res.data);
      setRecipes(res.data || []);
    } catch (err) {
      console.error("Search error:", err.response?.data || err.message);
      setRecipes([]);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setIngredients(value);

    if (value) {
      const lastWord = value.split(",").pop().trim().toLowerCase();
      const filtered = ingredientSuggestions.filter((i) =>
        i.startsWith(lastWord)
      );
      setSuggestions(filtered.slice(0, 5));
    } else setSuggestions([]);
  };

  const selectSuggestion = (s) => {
    let parts = ingredients.split(",");
    parts[parts.length - 1] = s;
    setIngredients(parts.join(", "));
    setSuggestions([]);
  };

  return (
    <div className="home-page">
      <div className="overlay">
        <div className="container py-5 d-flex flex-column align-items-center">
          <h2 className="text-black mb-4 fw-bold text-center">🍳 Recipe Finder</h2>

          {/* Search Panel */}
          <div
            className="glass-card p-4 mb-5 shadow-lg rounded-4 w-100"
            style={{ maxWidth: "900px" }}
          >
            <div className="row g-3 align-items-end">
              <div className="col-md-5 position-relative">
                <label className="form-label fw-semibold text-white">
                  Ingredients
                </label>
                <input
                  className="form-control shadow-sm rounded"
                  value={ingredients}
                  onChange={handleInputChange}
                  placeholder="e.g. chicken, tomato"
                />
                {suggestions.length > 0 && (
                  <ul
                    className="list-group position-absolute w-100 z-3"
                    style={{ top: "100%", left: 0 }}
                  >
                    {suggestions.map((s, i) => (
                      <li
                        key={i}
                        className="list-group-item list-group-item-action"
                        onClick={() => selectSuggestion(s)}
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold text-white">Cuisine</label>
                <select
                  className="form-select shadow-sm rounded"
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                >
                  <option value="">Any</option>
                  <option>Italian</option>
                  <option>Indian</option>
                  <option>Mexican</option>
                  <option>Chinese</option>
                  <option>Thai</option>
                </select>
              </div>

              <div className="col-md-2">
                <label className="form-label fw-semibold text-white">Diet</label>
                <select
                  className="form-select shadow-sm rounded"
                  value={diet}
                  onChange={(e) => setDiet(e.target.value)}
                >
                  <option value="">Any</option>
                  <option>Vegetarian</option>
                  <option>Vegan</option>
                  <option>Gluten Free</option>
                  <option>Ketogenic</option>
                </select>
              </div>

              <div className="col-md-2">
                <button
                  className="btn btn-warning w-100 fw-semibold shadow-sm"
                  onClick={handleSearch}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    "Search"
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Recipe Cards */}
          <div className="row g-4 w-100 justify-content-center">
            {recipes.length === 0 && !loading && (
              <p className="text-white text-center col-12">
                No results — try another ingredient.
              </p>
            )}
            {recipes.map((r) => (
              <div key={r.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="recipe-card shadow-lg rounded-4 overflow-hidden">
                  <div className="card-img-wrapper">
                    {r.image && (
                      <img src={r.image} alt={r.title} className="recipe-img" />
                    )}
                    <div className="card-overlay d-flex flex-column justify-content-center align-items-center">
                      <Link
                        to={`/recipes/${r.id}`}
                        className="btn btn-warning fw-bold mb-2"
                      >
                        View Recipe
                      </Link>
                    </div>
                  </div>
                  <div className="p-3">
                    <h5 className="text-white text-truncate recipe-title">
                      {r.title}
                    </h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ Styles */}
      <style>{`
        .home-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        .glass-card {
          background: rgba(33, 37, 41, 0.85);
          backdrop-filter: blur(10px);
          border: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .glass-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        }

        .recipe-card {
          background: rgba(33, 37, 41, 0.85);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }

        .recipe-card:hover {
          transform: scale(1.05);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
        }

        .recipe-img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .recipe-card:hover .recipe-img {
          transform: scale(1.1);
        }

        .card-img-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
        }

        .card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.45);
          opacity: 0;
          transition: opacity 0.3s ease, transform 0.3s ease;
          border-radius: 1rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .recipe-card:hover .card-overlay {
          opacity: 1;
        }

        .btn-warning {
          background: #ffc107;
          border-color: #ffc107;
          color: #212529;
          font-weight: 600;
        }

        .btn-warning:hover {
          background: #e0a800;
          border-color: #e0a800;
        }

        .recipe-title {
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .recipe-card:hover .recipe-title {
          transform: translateY(-3px);
          color: #ffc107;
        }

        .list-group-item {
          cursor: pointer;
        }

        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}
