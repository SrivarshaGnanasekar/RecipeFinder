require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const recipeRoutes = require('./routes/recipes');
const favRoutes = require('./routes/favorites');
const reviewRoutes = require('./routes/reviews');
const userRecipes = require('./routes/userRecipes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    console.log('authRoutes:', typeof authRoutes);
    console.log('recipeRoutes:', typeof recipeRoutes);
    console.log('favRoutes:', typeof favRoutes);
    console.log('reviewRoutes:', typeof reviewRoutes);
    console.log('userRecipes:', typeof userRecipes);

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    app.use('/api/auth', authRoutes);
    app.use('/api/recipes', recipeRoutes);
    app.use('/api/favorites', favRoutes);
    app.use('/api/reviews', reviewRoutes);
    app.use('/api/user-recipes', userRecipes);

    app.get('/', (req, res) => res.send('Recipe Finder API'));
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (err) {
    console.error('Startup error', err);
    process.exit(1);
  }
}
start();
