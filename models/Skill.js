const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: Number, default: 0 },
  category: String,
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
