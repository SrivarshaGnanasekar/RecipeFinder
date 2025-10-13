// At the very top of backend/index.js or backend/routes/recipes.js
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const express = require('express');
const axios = require('axios');
const router = express.Router();

const SPOON = process.env.SPOONACULAR_API_KEY;
const YT_KEY = process.env.YOUTUBE_API_KEY;

// Search: ingredients + cuisine + diet (uses complexSearch for richer info)
router.get('/search', async (req, res) => {
  try {
    const { ingredients, cuisine, diet } = req.query;
    const params = {
      apiKey: SPOON,
      number: 12,
      addRecipeInformation: true
    };
    if (ingredients) params.includeIngredients = ingredients;
    if (cuisine) params.cuisine = cuisine;
    if (diet) params.diet = diet;

     // 🔹 Debugging: log what you're sending to Spoonacular
    console.log("Spoonacular params:", params);

    const r = await axios.get('https://api.spoonacular.com/recipes/complexSearch', { params });
    
    // 🔹 Debugging: log what Spoonacular returns
    console.log("Spoonacular results:", r.data.results);


    const results = (r.data.results || []).map(item => ({
      id: item.id,
      title: item.title,
      image: item.image,
      usedIngredientCount: item.usedIngredientCount || 0,
      missedIngredientCount: item.missedIngredientCount || 0
    }));
    res.json(results);
  } catch (err) {
    console.error('Search error', err.response?.data || err.message);
    res.status(500).json({ message: 'Search error' });
  }
});

// Details: recipe info + try to attach a YouTube video if possible
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const r = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`, {
      params: { apiKey: SPOON, includeNutrition: false }
    });
    const recipe = r.data;

    // If spoonacular returned a video or sourceUrl that is youtube -> use it
    let videoUrl = null;
    if (recipe.sourceUrl && recipe.sourceUrl.includes('youtube')) {
      videoUrl = recipe.sourceUrl;
    } else if (recipe.videos && Array.isArray(recipe.videos) && recipe.videos.length) {
      videoUrl = recipe.videos[0].youTubeId ? `https://www.youtube.com/watch?v=${recipe.videos[0].youTubeId}` : (recipe.videos[0].title || null);
    }

    // Fallback: call YouTube Data API to search for "<title> recipe"
    if (!videoUrl && YT_KEY) {
      try {
        const q = `${recipe.title} recipe`;
        const y = await axios.get('https://www.googleapis.com/youtube/v3/search', {
          params: {
            key: YT_KEY,
            q,
            part: 'snippet',
            type: 'video',
            maxResults: 1
          }
        });
        if (y.data.items && y.data.items.length) {
          const vid = y.data.items[0];
          videoUrl = `https://www.youtube.com/watch?v=${vid.id.videoId}`;
        }
      } catch (e) {
        console.warn('YouTube fallback failed', e.response?.data || e.message);
      }
    }

    recipe.youtube = videoUrl || null;
    res.json(recipe);
  } catch (err) {
    console.error('Details error', err.response?.data || err.message);
    res.status(500).json({ message: 'Details error' });
  }
});

module.exports = router;
