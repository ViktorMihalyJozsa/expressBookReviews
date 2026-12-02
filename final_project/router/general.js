const express = require('express');
let books = require('./booksdb.js');
let isValid = require('./auth_users.js').isValid;
let users = require('./auth_users.js').users;

const public_users = express.Router();


// TASK 1: Retrieve all books
public_users.get('/', (req, res) => {
    return res.status(200).json(books);
});


// TASK 2: Retrieve a book by ISBN
public_users.get('/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    if (!books[isbn]) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    return res.status(200).json(books[isbn]);
});


// TASK 3: Retrieve books by author
public_users.get('/author/:author', (req, res) => {
    const author = req.params.author.toLowerCase();

    const result = Object.keys(books)
        .filter(key =>
            books[key].author.toLowerCase() === author
        )
        .map(key => books[key]);

    if (result.length === 0) {
        return res.status(404).json({
            message: 'No books found for this author'
        });
    }

    return res.status(200).json(result);
});


// TASK 4: Retrieving books by title
public_users.get('/title/:title', (req, res) => {
    const title = req.params.title.toLowerCase();

    const result = Object.keys(books)
        .filter(key =>
            books[key].title.toLowerCase() === title
        )
        .map(key => books[key]);

    if (result.length === 0) {
        return res.status(404).json({
            message: 'No books found with this title'
        });
    }

    return res.status(200).json(result);
});


// TASK 5: Retrieving book ratings
public_users.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    if (!books[isbn]) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    if (Object.keys(books[isbn].reviews).length === 0) {
        return res.status(200).json({
            message: 'No reviews found for this book.'
        });
    }

    return res.status(200).json(books[isbn].reviews);
});


// TASK 6: Registering a new user
public_users.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password ||
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() || !password.trim()) {
        return res.status(400).json({
            message: 'Username and password are required'
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: 'User already exists'
        });
    }

    users.push({
        username: username.trim(),
        password: password
    });

    return res.status(201).json({
        message: 'User successfully registered'
    });
});


const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';


// TASK 10: Get all books using Promise
function getAllBooks() {
    return axios.get(`${API_BASE_URL}/`)
        .then(response => {
            return response.data;
        })
        .catch(error => {
            console.error('Task 10 error:', error.message);
            throw error;
        });
}


// TASK 11: Get book by ISBN using async/await
async function getBookByISBN(isbn) {
    try {
        const response = await axios.get(
            `${API_BASE_URL}/isbn/${encodeURIComponent(isbn)}`
        );
        return response.data;
    } catch (error) {
        console.error('Task 11 error:', error.message);
        throw error;
    }
}


// TASK 12: Get books by Author using Promise
function getBooksByAuthor(author) {
    return axios.get(
        `${API_BASE_URL}/author/${encodeURIComponent(author)}`
    )
        .then(response => {
            return response.data;
        })
        .catch(error => {
            console.error('Task 12 error:', error.message);
            throw error;
        });
}


// TASK 13: Get books by Title using async/await
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(
            `${API_BASE_URL}/title/${encodeURIComponent(title)}`
        );
        return response.data;
    } catch (error) {
        console.error('Task 13 error:', error.message);
        throw error;
    }
}


// Export Express router and Axios functions
module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
