
const express = require('express');
const bcrypt = require('bcrypt');

const router = express.Router();

const {
    registerUser,
    findUserByEmail
} = require('../models/userModel');

// Student Registration
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters'
            });
        }

        findUserByEmail(email, async (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: 'Database error'
                });
            }

            if (results.length > 0) {
                return res.status(409).json({
                    message: 'Email already registered'
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            registerUser({
                full_name,
                email,
                password: hashedPassword,
                role: 'student'
            }, (err) => {
                if (err) {
                    return res.status(500).json({
                        message: 'Registration failed'
                    });
                }

                res.status(201).json({
                    message: 'Registration successful'
                });
            });
        });

    } catch (error) {
        res.status(500).json({
            message: 'Something went wrong'
        });
    }
});

// Student Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Please enter email and password'
        });
    }

    findUserByEmail(email, async (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database error'
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = results[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        res.json({
            message: 'Login successful',
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });
    });
});

module.exports = router;
