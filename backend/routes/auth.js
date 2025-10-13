const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');
const { auth } = require('../middleware/auth');

// register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }});
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }});
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// get current user
router.get('/me', auth, (req, res) => {
  res.json({ user: req.user });
});

// one-time admin setup: call once with ADMIN_SETUP_SECRET to set a user's isAdmin
router.post('/setup-admin', async (req, res) => {
  try {
    const { email, secret } = req.body;
    if (!process.env.ADMIN_SETUP_SECRET) return res.status(400).json({ message: 'Admin setup not configured' });
    if (secret !== process.env.ADMIN_SETUP_SECRET) return res.status(403).json({ message: 'Bad secret' });
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isAdmin = true;
    await user.save();
    res.json({ message: 'User promoted to admin' });
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

module.exports = router;
