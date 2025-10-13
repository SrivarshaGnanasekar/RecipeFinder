import React, { useState } from "react";
import axios from "axios";
import bgImage from "../assets/back.jpg"; // same as Register

export default function UploadRecipe() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [diet, setDiet] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const baseUrl = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("Please login to upload a recipe.");
    setLoading(true);

    try {
      await axios.post(
        `${baseUrl}/api/user-recipes`,
        {
          title,
          image,
          ingredients: ingredients.split(",").map((i) => i.trim()),
          instructions,
          cuisine,
          diet,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Recipe uploaded successfully!");
      setTitle("");
      setImage("");
      setIngredients("");
      setInstructions("");
      setCuisine("");
      setDiet("");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error uploading recipe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-bg d-flex justify-content-center align-items-center min-vh-100 py-5">
      <div className="container" style={{ maxWidth: "700px" }}>
        <h2 className="text-center text-black mb-4 fw-bold">🍳 Upload Your Recipe</h2>

        <form
          className="upload-card p-4 shadow-lg rounded-4"
          onSubmit={handleSubmit}
        >
          <label className="form-label text-white">Title*</label>
          <input
            className="form-control mb-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label className="form-label text-white">Image URL</label>
          <input
            className="form-control mb-3"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <label className="form-label text-white">
            Ingredients* (comma separated)
          </label>
          <input
            className="form-control mb-3"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            required
          />

          <label className="form-label text-white">Instructions*</label>
          <textarea
            className="form-control mb-3"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={5}
            required
          />

          <label className="form-label text-white">Cuisine</label>
          <input
            className="form-control mb-3"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          />

          <label className="form-label text-white">Diet</label>
          <input
            className="form-control mb-3"
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-warning w-100 fw-semibold shadow-sm"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm"></span>
            ) : (
              "Upload Recipe"
            )}
          </button>
        </form>
      </div>

      {/* Inline CSS */}
      <style>{`
        .upload-bg {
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

        .upload-card {
          background: rgba(33, 37, 41, 0.85);
          backdrop-filter: blur(10px);
          border: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .upload-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.25);
        }

        .form-control {
          background-color: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
        }

        .form-control:focus {
          background-color: rgba(255,255,255,0.15);
          border-color: #ffc107;
          box-shadow: 0 0 5px rgba(255, 193, 7, 0.6);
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
