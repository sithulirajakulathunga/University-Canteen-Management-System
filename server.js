
const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Authentication Routes
const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);

// Home route
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
