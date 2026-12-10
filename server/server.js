const express = require("express");
const cors = require("cors");
const path = require("path");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

require("dotenv").config();

const pool = require("./db");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const mealRoutes = require("./routes/mealRoutes");

const app = express();
const PORT = process.env.PORT || 5001;
const isProduction = process.env.NODE_ENV === "production";

// Production settings
if (isProduction) {
    app.set("trust proxy", 1);
}

// Middleware
if (!isProduction) {
    app.use(cors({
        origin: "http://localhost:5173",
        credentials: true
    }));
}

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
        secure: isProduction,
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

// Handle invalid API routes
app.use("/api", (req, res) => {
    res.status(404).json({
        message: "API route not found."
    });
});

// Serve the React frontend in production
if (isProduction) {
    const clientPath = path.join(__dirname, "../client/dist");

    app.use(express.static(clientPath));

    app.use((req, res, next) => {
        if (req.method === "GET") {
            return res.sendFile(
                path.join(clientPath, "index.html")
            );
        }

        next();
    });
} else {
    app.get("/", (req, res) => {
        res.send("BiteRush API is running!");
    });
}

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});