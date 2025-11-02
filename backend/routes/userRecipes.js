const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const UserRecipe = require("../models/UserRecipe");
const { auth } = require("../middleware/auth");

// ✅ POST: Add a recipe (protected)
router.post("/", auth, async (req, res) => {
  const { title, image, ingredients, instructions, cuisine, diet } = req.body;

  if (!title || !ingredients || !instructions) {
    return res
      .status(400)
      .json({ message: "Title, ingredients, and instructions are required" });
  }
  

  try {
    const recipe = new UserRecipe({
      title,
      image,
      ingredients,
      instructions,
      cuisine,
      diet,
      createdBy: req.user._id,
    });
    await recipe.save();
    res.status(201).json({ message: "Recipe uploaded successfully", recipe });
  } catch (err) {
    console.error("Error saving recipe:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET: All recipes (public)
router.get("/", async (req, res) => {
  try {
    const recipes = await UserRecipe.find().sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error("Error fetching recipes:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET: User's own recipes (protected)
router.get("/my", auth, async (req, res) => {
  try {
    const recipes = await UserRecipe.find({ createdBy: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(recipes);
  } catch (err) {
    console.error("Error fetching user recipes:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET: Any recipe by ID (public)
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  // Prevent crash when 'id' is not a valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid recipe ID" });
  }

  try {
    const recipe = await UserRecipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    console.error("Error fetching recipe:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
