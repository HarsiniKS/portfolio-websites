const Skill = require('../models/Skill');

exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ level: -1 });
    res.json(skills);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
