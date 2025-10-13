import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");
  const baseUrl = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      try {
        // Try fetching from user uploads first
        const resUser = await axios.get(`${baseUrl}/api/user-recipes/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRecipe(resUser.data);
      } catch (err) {
        try {
          // Fallback to Spoonacular API
          const resApi = await axios.get(`${baseUrl}/api/recipes/${id}`);
          setRecipe(resApi.data);
        } catch (apiErr) {
          console.error("Recipe fetch failed", err, apiErr);
          setRecipe(null);
        }
      } finally {
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`${baseUrl}/api/reviews/${id}`);
        setReviews(res.data || []);
      } catch (err) {
        console.error("Failed to load reviews", err);
      }
    };

    fetchRecipe();
    fetchReviews();
  }, [id]);

  const saveFavorite = async () => {
    if (!token) return alert("Login to save favorites!");
    setSaving(true);
    try {
      await axios.post(
        `${baseUrl}/api/favorites`,
        {
          recipeId: recipe._id || recipe.id,
          title: recipe.title,
          thumb: recipe.image,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Saved to favorites!");
    } catch (err) {
      alert(err?.response?.data?.message || "Error saving favorite");
    }
    setSaving(false);
  };

  const postReview = async () => {
    if (!token) return alert("Login to post reviews");
    if (!comment.trim()) return alert("Comment cannot be empty");
    try {
      await axios.post(
        `${baseUrl}/api/reviews`,
        {
          recipeId: recipe._id || recipe.id,
          rating,
          comment,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setComment("");
      setRating(5);

      const res = await axios.get(`${baseUrl}/api/reviews/${id}`);
      setReviews(res.data || []);
    } catch (err) {
      alert(err?.response?.data?.message || "Error posting review");
    }
  };

  if (loading)
    return (
      <div className="recipe-bg d-flex justify-content-center align-items-center vh-100">
        <p className="text-white fs-5 bg-dark bg-opacity-75 p-3 rounded-3">
          Loading recipe...
        </p>
      </div>
    );

  if (!recipe)
    return (
      <div className="recipe-bg d-flex justify-content-center align-items-center vh-100">
        <p className="text-white fs-5 bg-dark bg-opacity-75 p-3 rounded-3">
          Recipe not found.
        </p>
      </div>
    );

  return (
    <div className="recipe-bg py-5">
      <div className="container">
        <Link to="/" className="btn btn-secondary mb-4">
          ⬅ Back to Search
        </Link>

        <div className="card recipe-card shadow-lg p-4 rounded-4">
          <h2 className="text-center mb-3 text-white fw-bold">
            {recipe.title}
          </h2>

          <div className="text-center mb-4">
            {recipe.image && (
              <img
                src={recipe.image}
                alt={recipe.title}
                className="img-fluid recipe-img rounded mb-3"
              />
            )}
            <div>
              {user && (
                <button
                  className="btn btn-warning me-2"
                  onClick={saveFavorite}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "★ Save to Favorites"}
                </button>
              )}
              {recipe.youtube && (
                <a
                  className="btn btn-danger"
                  href={recipe.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on YouTube
                </a>
              )}
            </div>
          </div>

          <h4 className="text-white">Ingredients</h4>
          <ul>
            {(recipe.ingredients || recipe.extendedIngredients || []).map(
              (ing, idx) => (
                <li key={idx} className="text-white">
                  {ing.name || ing}
                </li>
              )
            )}
          </ul>

          <h4 className="text-white mt-4">Instructions</h4>
          <div
            className="text-white"
            dangerouslySetInnerHTML={{
              __html:
                recipe.instructions ||
                recipe.summary ||
                "No instructions provided.",
            }}
          />

          <hr className="border-light my-4" />

          <h4 className="text-white">Reviews</h4>
          {reviews.length === 0 && (
            <p className="text-white">No reviews yet</p>
          )}
          {reviews.map((r) => (
            <div
              key={r._id}
              className="border border-light p-3 mb-3 rounded bg-dark bg-opacity-75"
            >
              <strong className="text-white">{r.user?.name || "User"}</strong>{" "}
              — <span className="text-warning">{r.rating}/5</span>
              <div className="text-white">{r.comment}</div>
            </div>
          ))}

          {user && (
            <div className="mt-3">
              <h5 className="text-white">Post a review</h5>
              <select
                className="form-select w-auto mb-2 shadow-sm rounded"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <textarea
                className="form-control mb-2 shadow-sm rounded"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
              />
              <button className="btn btn-warning" onClick={postReview}>
                Submit Review
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .recipe-bg {
          background: url('/back.jpg') no-repeat center center/cover;
          background-attachment: fixed;
          width: 100%;
          min-height: 100vh;
        }

        .recipe-card {
          background: rgba(33, 37, 41, 0.88);
          backdrop-filter: blur(10px);
          border: none;
        }

        .recipe-img {
          transition: transform 0.3s ease;
          max-height: 400px;
          object-fit: cover;
        }

        .recipe-img:hover {
          transform: scale(1.05);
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

        .btn-danger {
          background: #dc3545;
          border-color: #dc3545;
          color: #fff;
          font-weight: 600;
        }

        .btn-danger:hover {
          background: #c82333;
          border-color: #c82333;
        }
      `}</style>
    </div>
  );
}
