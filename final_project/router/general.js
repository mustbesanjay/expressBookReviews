const axios = require('axios');
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const BASE_URL = "http://localhost:5000";


public_users.post('/register', function (req, res) {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: "Username already exists"
        });
    }

    users.push({
        username: username,
        password: password
    });

    return res.status(200).json({
        message: "User successfully registered"
    });
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
    return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn]);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});
  
// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const result = {};

    Object.keys(books).forEach(function (isbn) {
        if (books[isbn].author.toLowerCase() ===
            author.toLowerCase()) {
            result[isbn] = books[isbn];
        }
    });

    if (Object.keys(result).length === 0) {
        return res.status(404).json({
            message: "No books found for this author"
        });
    }

    return res.status(200).json(result);
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const result = {};

    Object.keys(books).forEach(function (isbn) {
        if (books[isbn].title.toLowerCase() ===
            title.toLowerCase()) {
            result[isbn] = books[isbn];
        }
    });

    if (Object.keys(result).length === 0) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    return res.status(200).json(result);
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(
            books[isbn].reviews
        );
    }

    return res.status(404).json({
        message: "Book not found"
    });
});

// Task 10: Get all books using Async/Await
const getAllBooks = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/`);
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
    }
};

// Task 11: Get book by ISBN using Async/Await
const getBookByISBN = async (isbn) => {
    try {
        const response = await axios.get(
            `${BASE_URL}/isbn/${isbn}`
        );
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
    }
};

// Task 12: Get books by author using Async/Await
const getBooksByAuthor = async (author) => {
    try {
        const response = await axios.get(
            `${BASE_URL}/author/${encodeURIComponent(author)}`
        );
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
    }
};

// Task 13: Get books by title using Async/Await
const getBooksByTitle = async (title) => {
    try {
        const response = await axios.get(
            `${BASE_URL}/title/${encodeURIComponent(title)}`
        );
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
    }
};
module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
