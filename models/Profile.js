const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: String,
  title: String,
  bio: String,
  avatarUrl: String,
  links: {
    linkedin: String,
    github: String,
    twitter: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Profile', ProfileSchema);
