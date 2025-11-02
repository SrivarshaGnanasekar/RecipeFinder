import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import bgImage from "../assets/back.jpg"; // import same background

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const baseUrl = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  useEffect(() => {
    if (!token) return;

    const fetchRecipes = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/api/user-recipes`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRecipes(data);
      } catch (err) {
        console.error(err);
        alert(err?.response?.data?.message || "Error fetching recipes");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [token]);

  if (!token)
    return (
      <div className="recipe-bg d-flex justify-content-center align-items-center vh-100">
        <p className="text-center text-white fs-5 bg-dark bg-opacity-75 p-3 rounded-3">
          Please login to see your recipes.
        </p>
      </div>
    );

  if (loading)
    return (
      <div className="recipe-bg d-flex justify-content-center align-items-center vh-100">
        <p className="text-center text-white fs-5 bg-dark bg-opacity-75 p-3 rounded-3">
          Loading your recipes...
        </p>
      </div>
    );

  return (
    <div className="recipe-bg min-vh-100 py-5">
      <div className="container">
        <h2 className="text-black mb-4 text-center fw-bold">🍳  User Uploaded Recipes</h2>

        {recipes.length === 0 ? (
          <p className="text-white text-center fs-5 bg-dark bg-opacity-75 p-3 rounded-3">
            You haven't uploaded any recipes yet.
          </p>
        ) : (
          <div className="row">
            {recipes.map((recipe) => (
              <div key={recipe._id} className="col-md-4 mb-4">
                <div className="card shadow-lg h-100 recipe-card">
                  {recipe.image && (
                    <img
                      src={recipe.image}
                      className="card-img-top"
                      alt={recipe.title}
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{recipe.title}</h5>
                    <p className="card-text text-truncate">
                      {recipe.ingredients.join(", ")}
                    </p>
                    <Link
                      to={`/recipes/${recipe._id}`}
                      className="btn btn-warning mt-auto fw-semibold shadow-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .recipe-bg {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .recipe-card {
          background: rgba(33, 37, 41, 0.85);
          backdrop-filter: blur(10px);
          color: white;
          border: none;
          border-radius: 1rem;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .recipe-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.25);
        }

        .recipe-card img {
          height: 180px;
          object-fit: cover;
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
      `}</style>
    </div>
  );
}
