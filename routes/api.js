const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const profileController = require('../controllers/profileController');
const projectController = require('../controllers/projectController');
const skillController = require('../controllers/skillController');
const contactController = require('../controllers/contactController');

// Public APIs
router.get('/profile', profileController.getProfile);
router.get('/projects', projectController.getProjects);
router.get('/skills', skillController.getSkills);

// Contact form
router.post('/contact', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').trim().isLength({ min: 5 }).withMessage('Message is too short'),
], contactController.postContact);

module.exports = router;
