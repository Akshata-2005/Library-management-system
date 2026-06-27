const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);

    res.status(201).json({
      success: true,
      book,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Book Deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const borrowBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book)
      return res.status(404).json({ message: "Book not found" });

    if (book.availableQuantity <= 0)
      return res.status(400).json({ message: "Book unavailable" });

    const alreadyBorrowed = await Borrow.findOne({
      memberId: req.user._id,
      bookId: book._id,
      status: "borrowed",
    });

    if (alreadyBorrowed)
      return res.status(400).json({ message: "Already borrowed" });

    await Borrow.create({
      memberId: req.user._id,
      bookId: book._id,
    });

    book.availableQuantity--;

    await book.save();

    res.json({
      success: true,
      message: "Book Borrowed Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const returnBook = async (req, res) => {
  try {
    const borrow = await Borrow.findOne({
      memberId: req.user._id,
      bookId: req.params.id,
      status: "borrowed",
    });

    if (!borrow)
      return res.status(404).json({ message: "Borrow record not found" });

    borrow.status = "returned";
    borrow.returnDate = new Date();

    await borrow.save();

    const book = await Book.findById(req.params.id);

    book.availableQuantity++;

    await book.save();

    res.json({
      success: true,
      message: "Book Returned Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
};