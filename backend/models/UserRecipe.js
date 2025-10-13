const mongoose = require('mongoose');

const UserRecipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: String,          // Optional URL
  ingredients: [String],  // Array of strings
  instructions: String,
  cuisine: String,
  diet: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserRecipe', UserRecipeSchema);
