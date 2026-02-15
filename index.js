const app = require("./src/app");
const redisClient = require("./src/redis");
const PORT = 3000;

(async () => {
  await redisClient.connect();
})();

app.listen(3000, () => {
  console.log(`Server is running on ${PORT}`);
});
