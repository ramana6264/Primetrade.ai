const User = require('../models/User');

async function getProfile(req, res) {
  return res.status(200).json(req.user);
}

async function updateProfile(req, res) {
  const { name, bio } = req.body;

  const updated = await User.findByIdAndUpdate(
    req.user._id,
    { name, bio },
    { new: true }
  ).select('-password');

  return res.status(200).json(updated);
}

module.exports = { getProfile, updateProfile };
