require("dotenv").config();
const express = require("express");
const weatherRoutes = require("./routes/weather.route");

const app = express();

// middleware
app.use(express.json());

app.use("/api/v1/", weatherRoutes);

module.exports = app;
