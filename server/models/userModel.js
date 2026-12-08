const pool = require("../db");

// Find a user by email
async function findUserByEmail(email) {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
}

// Create a new user
async function createUser(fullName, phone, email, passwordHash) {
    const result = await pool.query(
        `INSERT INTO users (full_name, phone, email, password_hash)
         VALUES ($1, $2, $3, $4)
         RETURNING id, full_name, phone, email`,
        [fullName, phone, email, passwordHash]
    );

    return result.rows[0];
}

// Find a user by ID
async function findUserById(id) {
    const result = await pool.query(
        "SELECT id, full_name, phone, email FROM users WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

module.exports = {
    findUserByEmail,
    createUser,
    findUserById
};