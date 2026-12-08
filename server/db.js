const { Pool } = require("pg");
require("dotenv").config();

// Connect to the PostgreSQL database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

module.exports = pool;