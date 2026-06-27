const User = require("../models/User");
const Borrow = require("../models/Borrow");

const getMembers = async (req, res) => {
  try {
    const members = await User.find({ role: "member" }).select("-password");

    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Member Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const myBooks = async (req, res) => {
  try {
    const books = await Borrow.find({
      memberId: req.user._id,
      status: "borrowed",
    }).populate("bookId");

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMembers,
  deleteMember,
  myBooks,
};