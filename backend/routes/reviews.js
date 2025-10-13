const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const Review = require('../models/Review');

// Post a review (requires login)
router.post('/', auth, async (req, res) => {
  try {
    const { recipeId, rating, comment } = req.body;
    if (!recipeId || !rating) return res.status(400).json({ message: 'Missing fields' });
    const review = await Review.create({ user: req.user._id, recipeId, rating, comment });
    res.json(review);
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

// Get reviews for a recipe
router.get('/:recipeId', async (req, res) => {
  const reviews = await Review.find({ recipeId: req.params.recipeId }).populate('user', 'name');
  res.json(reviews);
});

// Admin can delete a review
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    const r = await Review.findById(req.params.id);
    if (!r) return res.status(404).json({ message: 'Not found' });
    await r.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

module.exports = router;
