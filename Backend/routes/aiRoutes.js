const express = require("express");
const router = express.Router();
const aiController = require("../controllers/aiController");

// GET /api/ai/gemini-insight
router.get("/gemini-insight", aiController.getGeminiRecommendation);

module.exports = router;
