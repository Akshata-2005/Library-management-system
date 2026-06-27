const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
} = require("../controllers/bookController");

router.get("/", protect, getBooks);
router.get("/:id", protect, getBook);

router.post("/", protect, authorize("librarian"), addBook);

router.put("/:id", protect, authorize("librarian"), updateBook);

router.delete("/:id", protect, authorize("librarian"), deleteBook);

router.post("/:id/borrow", protect, authorize("member"), borrowBook);

router.post("/:id/return", protect, authorize("member"), returnBook);

module.exports = router;