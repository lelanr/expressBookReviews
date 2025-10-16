const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const { username, password } = req.body;
  
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }
  
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }
  
    users.push({ username, password });
    return res.status(201).json({ message: "User registered successfully" });
  });
  

// Get the book list available in the shop
public_users.get('/', async (req, res) => {
    try {
        const getBooks = () => new Promise((resolve, reject) => {
            if (books) resolve(books);
            else reject("No books found");
        });

        const bookList = await getBooks();
        res.status(200).json(bookList);
    } catch (error) {
        res.status(500).json({ message: error });
    }
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    const isbn = req.params.isbn;

    try {
        const getBookByIsbn = () => new Promise((resolve, reject) => {
            if (books[isbn]) resolve(books[isbn]);
            else reject("Book not found");
        });

        const book = await getBookByIsbn();
        res.status(200).json(book);
    } catch (error) {
        res.status(404).json({ message: error });
    }
});
  
// Get book details based on author
public_users.get('/author/:author', async (req, res) => {
    const author = req.params.author;

    try {
        const getBooksByAuthor = () => new Promise((resolve, reject) => {
            const filtered = Object.values(books).filter(b => b.author.toLowerCase() === author.toLowerCase());
            if (filtered.length > 0) resolve(filtered);
            else reject("Author not found");
        });

        const booksByAuthor = await getBooksByAuthor();
        res.status(200).json(booksByAuthor);
    } catch (error) {
        res.status(404).json({ message: error });
    }
});

// Get all books based on title
public_users.get('/title/:title', async (req, res) => {
    const title = req.params.title;

    try {
        const getBooksByTitle = () => new Promise((resolve, reject) => {
            const filtered = Object.values(books).filter(b => b.title.toLowerCase() === title.toLowerCase());
            if (filtered.length > 0) resolve(filtered);
            else reject("Title not found");
        });

        const booksByTitle = await getBooksByTitle();
        res.status(200).json(booksByTitle);
    } catch (error) {
        res.status(404).json({ message: error });
    }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
   const isbn = req.params.isbn
   const book = books[isbn]
   if(book){
    res.send(book.reviews)
   }
   else{
    res.status(404).json({message:"book not found"})
   }
});

module.exports.general = public_users;
