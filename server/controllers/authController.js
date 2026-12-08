const bcrypt = require("bcryptjs");
const User = require("../models/userModel");

// Register a new account
async function register(req, res) {
    try {
        const { fullName, phone, email, password } = req.body;

        if (
            ![fullName, phone, email, password].every(
                value => typeof value === "string" && value.trim()
            )
        ) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: "Password must be at least 8 characters and no more than 72 bytes."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        // Hash the password before saving it
        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.createUser(
            fullName.trim(),
            phone.trim(),
            normalizedEmail,
            passwordHash
        );

        res.status(201).json({
            message: "Account created successfully!",
            user
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        console.error(error.message);

        res.status(500).json({
            message: "Unable to create account."
        });
    }
}

// Log in to an existing account
async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Please enter your email and password."
            });
        }

        const user = await User.findUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user || Buffer.byteLength(password) > 72) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Create a new session after login
        req.session.regenerate(error => {
            if (error) {
                return res.status(500).json({
                    message: "Unable to create session."
                });
            }

            req.session.userId = user.id;

            req.session.save(error => {
                if (error) {
                    return res.status(500).json({
                        message: "Unable to save session."
                    });
                }

                res.json({
                    message: "Login successful!",
                    user: {
                        id: user.id,
                        full_name: user.full_name,
                        email: user.email
                    }
                });
            });
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to log in."
        });
    }
}

// Log out and remove the session
function logout(req, res) {
    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({
                message: "Unable to log out."
            });
        }

        res.clearCookie("biterush.sid");

        res.json({
            message: "Logged out successfully!"
        });
    });
}

// Get the currently logged-in user
async function getCurrentUser(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "You are not logged in."
            });
        }

        const user = await User.findUserById(req.session.userId);

        if (!user) {
            return res.status(401).json({
                message: "User not found."
            });
        }

        res.json({ user });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to retrieve user."
        });
    }
}

module.exports = {
    register,
    login,
    logout,
    getCurrentUser
};