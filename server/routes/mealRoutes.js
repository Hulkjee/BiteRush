const express = require("express");
const mealController = require("../controllers/mealController");

const router = express.Router();

// Get a random meal from the external API
router.get("/random", mealController.getRandomMeal);

module.exports = router;