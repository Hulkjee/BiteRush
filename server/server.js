const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("BiteRush API is running!");
});

// Start the server
app.listen(PORT, (error) => {
    if (error) {
        console.error(error);
        return;
    }

    console.log(`Server running on port ${PORT}`);
});