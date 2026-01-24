const express = require('express');
const router = express.Router();
const WeatherController = require('../controllers/WeatherController');
const { protect } = require('../middlewares/authMiddleware');

// Route to get weather based on location query
// Protect middleware is optional if we want public weather, 
// but since it uses user profile usually, keeping it consistent is good.
// However, the controller relies on query param, so let's keep it protected to prevent abuse.
router.get('/', protect, WeatherController.getWeather);

module.exports = router;
