const redis = require("redis");

const redisClient = redis.createClient({
  host: "localhost",
  port: 6479,
});

redisClient.on("error", (err) => {
  console.log("Redis client error", err.message);
});

redisClient.on("connect", () => {
  console.log("Connected to Redis");
});

module.exports = redisClient
