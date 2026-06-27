const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getMembers,
  deleteMember,
  myBooks,
} = require("../controllers/memberController");

router.get("/", protect, authorize("librarian"), getMembers);

router.delete("/:id", protect, authorize("librarian"), deleteMember);

router.get("/me/books", protect, authorize("member"), myBooks);

module.exports = router;