const express = require("express");
function route(data) {
  const router = express.Router();
  router.get("/books", (req, res) => {
    res.json(data.books);
  });

  router.get("/reviews", (req, res) => {
    res.json(data.reviews);
  });
  router.get("/authors", (req, res) => {
    res.json(data.authors);
  });

  router.get("/books/:id", (req, res) => {
    const bookId = req.params.id;
    const book = data.books.find((book) => book.id === bookId);
    if (!book) {
      res.status(404).send("Book not found");
    } else {
      res.json(book);
    }
  });
  router.get("/reviews/:id", (req, res) => {
    const reviewId = req.params.id;
    const review = data.reviews.find((review) => review.id === reviewId);
    if (!review) {
      res.status(404).send("Review not found");
    } else {
      res.json(review);
    }
  });
  router.get("/authors/:id", (req, res) => {
    const authorId = req.params.id;
    const author = data.authors.find((author) => author.id === authorId);
    if (!author) {
      res.status(404).send("Author not found");
    } else {
      res.json(author);
    }
  });

  return router;
}

module.exports = route;
