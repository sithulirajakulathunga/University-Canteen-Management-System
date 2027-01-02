
const db = require('../config/db');

// Register new user
const registerUser = (userData, callback) => {
    const sql = `
        INSERT INTO users (full_name, email, password, role)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            userData.full_name,
            userData.email,
            userData.password,
            userData.role || 'student'
        ],
        callback
    );
};

// Find user by email
const findUserByEmail = (email, callback) => {
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email], callback);
};

module.exports = {
    registerUser,
    findUserByEmail
};
