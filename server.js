require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const filmRoutes = require("./routes/filmRoutes");
const authRoutes = require("./routes/authRoutes");
const peopleRoutes = require("./routes/peopleRoutes");
const speciesRoutes = require("./routes/speciesRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const locationRoutes = require("./routes/locationRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

app.use("/api/films", filmRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/people", peopleRoutes);

app.use("/api/species", speciesRoutes);

app.use("/api/vehicles", vehicleRoutes);

app.use("/api/locations", locationRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route Not Found"
    });
});

app.use(errorHandler);
// Default Route
app.get("/", (req, res) => {
    res.send("Star Wars API is Running...");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});