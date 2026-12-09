const express = require("express");
const cors = require("cors");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

require("dotenv").config();

const pool = require("./db");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const mealRoutes = require("./routes/mealRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

// Store login sessions in PostgreSQL
app.use(session({
    store: new pgSession({
        pool: pool,
        createTableIfMissing: true
    }),
    name: "biterush.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Authentication routes
app.use("/api/auth", authRoutes);

// Order management routes
app.use("/api/orders", orderRoutes);

// External meal API routes
app.use("/api/meals", mealRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("BiteRush API is running!");
});

// Check the database connection
app.get("/api/db-test", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            message: "Database connected successfully!"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});