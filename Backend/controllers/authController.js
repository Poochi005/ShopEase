const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

function createToken(user) {
    return jwt.sign({
            id: user.id,
            email: user.email,
            username: user.username
        },
        process.env.JWT_SECRET, { expiresIn: "7d" }
    );
}


// ===============================
// REGISTER
// ===============================

exports.register = async(req, res) => {

    try {

        const { username, email, password } = req.body;


        if (!username || !email || !password) {

            return res.status(400).json({
                message: "Username, email and password are required"
            });

        }


        if (password.length < 6) {

            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });

        }


        // Check existing user

        const [existing] = await db.execute(
            "SELECT id FROM users2 WHERE email = ? LIMIT 1", [email.trim().toLowerCase()]
        );


        if (existing.length) {

            return res.status(409).json({
                message: "Email is already registered"
            });

        }


        // Hash password

        const passwordHash =
            await bcrypt.hash(password, 12);


        // Insert user

        const [result] = await db.execute(
            "INSERT INTO users2 (username, email, password) VALUES (?, ?, ?)", [
                username.trim(),
                email.trim().toLowerCase(),
                passwordHash
            ]
        );


        const user = {

            id: result.insertId,

            username: username.trim(),

            email: email.trim().toLowerCase()

        };


        // Create JWT

        const token =
            createToken(user);


        res.status(201).json({

            message: "Registration successful",

            token,

            user

        });


    } catch (error) {

        console.error("REGISTER ERROR:", error);

        res.status(500).json({
            message: "Server error"
        });

    }

};



// ===============================
// LOGIN
// ===============================

exports.login = async(req, res) => {

    try {

        const { email, password } = req.body;


        if (!email || !password) {

            return res.status(400).json({
                message: "Email and password are required"
            });

        }


        // Find user

        const [rows] = await db.execute(

            "SELECT id, username, email, password FROM users2 WHERE email = ? LIMIT 1",

            [
                email.trim().toLowerCase()
            ]

        );


        if (!rows.length) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }


        const user = rows[0];


        // Compare password

        const validPassword =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!validPassword) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }


        // Remove password

        delete user.password;


        // Create token

        const token =
            createToken(user);


        res.json({

            message: "Login successful",

            token,

            user

        });


    } catch (error) {

        console.error("LOGIN ERROR:", error);

        res.status(500).json({
            message: "Server error"
        });

    }

};