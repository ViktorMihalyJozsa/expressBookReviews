
const express = require('express');
const jwt = require('jsonwebtoken');

let books = require('./booksdb.js');

const regd_users = express.Router();

const JWT_SECRET = 'bookshop_secret_key';

let users = [];


// Felhasználónév ellenőrzése
const isValid = (username) => {
    return users.some(user => user.username === username);
};


// Felhasználónév és jelszó ellenőrzése
const authenticatedUser = (username, password) => {
    return users.some(user =>
        user.username === username &&
        user.password === password
    );
};


// 7. FELADAT: Bejelentkezés
regd_users.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required'
        });
    }

    if (!authenticatedUser(username, password)) {
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }

    const accessToken = jwt.sign(
        { username: username },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    req.session.authorization = {
        accessToken: accessToken,
        username: username
    };

    return res.status(200).json({
        message: 'User successfully logged in',
        accessToken: accessToken
    });
});


// 8. FELADAT: Értékelés hozzáadása vagy módosítása
regd_users.put('/auth/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const review = req.body.review;

    const username = req.user?.username || req.session.username;

    if (!username) {
        return res.status(401).json({
            message: 'User authentication required'
        });
    }

    if (!books[isbn]) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    if (typeof review !== 'string' || !review.trim()) {
        return res.status(400).json({
            message: 'Review text is required'
        });
    }

    books[isbn].reviews[username] = review.trim();

    return res.status(200).json({
        message: 'Review successfully added or updated',
        reviews: books[isbn].reviews
    });
});


// 9. FELADAT: Saját értékelés törlése
regd_users.delete('/auth/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    const username = req.user?.username || req.session.username;

    if (!username) {
        return res.status(401).json({
            message: 'User authentication required'
        });
    }

    if (!books[isbn]) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    if (!Object.prototype.hasOwnProperty.call(
        books[isbn].reviews,
        username
    )) {
        return res.status(404).json({
            message: 'You do not have a review for this book'
        });
    }

    delete books[isbn].reviews[username];

    return res.status(200).json({
        message: 'Your review has been successfully deleted',
        reviews: books[isbn].reviews
    });
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;

