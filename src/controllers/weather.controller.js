const { default: axios } = require("axios");
const redisClient = require("../redis");

const WEATHER_API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

const getWeatherDataByCoordinates = async (req, res) => {
  try {
    const { lon, lat, appId } = req.query;

    console.log(lon, lat);

    const apiKey = appId || WEATHER_API_KEY;

    if (!apiKey) {
      return res.status(400).json({
        error: "API key is required",
      });
    }

    let cacheKey;
    let queryParams = {
      appid: apiKey,
      units: "metric",
    };

    // Check if coordinates are provided
    if (lat && lon) {
      cacheKey = `weather:${lat}:${lon}`;
      queryParams.lat = lat;
      queryParams.lon = lon;
      console.log("Using coordinates:", lat, lon);
    } else {
      return res.status(400).json({
        error: "Either (lat & lon)  is required",
        examples: {
          coordinates: "/weather?lat=22.57862&lon=88.462605&appid=YOUR_KEY",
        },
      });
    }

    const cacheData = await redisClient.get(cacheKey);

    if (cacheData) {
      console.log("Cache HIT for lat & lon:", lat, lon);
      return res.json({
        source: "cache",
        data: JSON.parse(cacheData),
      });
    }

    console.log("Cache MISS");

    const apiUrl = `${WEATHER_API_BASE_URL}?lat=${lat}&lon=${lon}&appid${WEATHER_API_KEY}`;

    console.log(apiUrl);

    const response = await axios.get(WEATHER_API_BASE_URL, {
      params: queryParams,
    });

    const weatherData = response.data;

    await redisClient.setEx(cacheKey, 600, JSON.stringify(weatherData));

    console.log("Data cached for lat & lon:", lat, lon);

    return res.json({
      source: "api",
      data: weatherData,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
};

module.exports = {
  getWeatherDataByCoordinates,
};
