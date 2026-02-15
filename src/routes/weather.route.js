const express = require("express");
const {
  getWeatherDataByCoordinates,
} = require("../controllers/weather.controller");
const router = express.Router();

router.get("/weather", getWeatherDataByCoordinates);

module.exports = router;
