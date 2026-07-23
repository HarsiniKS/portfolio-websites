const Profile = require('../models/Profile');

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    res.json(profile || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
