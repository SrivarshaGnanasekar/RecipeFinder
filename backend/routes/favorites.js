const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Favorite = require('../models/Favorite');

router.post('/', auth, async (req, res) => {
  try {
    const { recipeId, title, thumb } = req.body;
    if (!recipeId) return res.status(400).json({ message: 'recipeId required' });
    const existing = await Favorite.findOne({ user: req.user._id, recipeId });
    if (existing) return res.status(400).json({ message: 'Already saved' });
    const fav = await Favorite.create({ user: req.user._id, recipeId, title, thumb });
    res.json(fav);
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

router.get('/', auth, async (req, res) => {
  const list = await Favorite.find({ user: req.user._id }).sort('-savedAt');
  res.json(list);
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const fav = await Favorite.findById(req.params.id);
    if (!fav) return res.status(404).json({ message: 'Not found' });
    if (fav.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not allowed' });
    await fav.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

module.exports = router;
