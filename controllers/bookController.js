const Book = require("../models/Book");
// Reserve books
const reserveBooks = async (req, res) => {
  const { bookIds } = req.body;

  let reservedCount = 0;

  for (const id of bookIds) {
    await Book.findByIdAndUpdate(id, { isAvailable: false });
    reservedCount++;
  }

  res.status(200).json({ msg: "Books reserved successfully", count: reservedCount });
};
// Get all books
const getAllBooks = async (req, res) => {
  const books = await Book.find();
  res.status(200).json({ books });
};

// Update a book
const updateBooks = async (req, res) => {
  const { id } = req.params;
  const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
  if (!updatedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ book: updatedBook });
};

//Create Book عشان اقدر اضيف id 
const createBook = async (req, res) => {
  const { title, author } = req.body;

  const newBook = await Book.create({
    title,
    author,
    isAvailable: true,
  });

  res.status(201).json({ book: newBook });
};


// Delete a book

const deleteBook = async (req, res) => {
  const { id } = req.params;

  const deletedBook = await Book.findByIdAndRemove(id);

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ msg: "Book deleted" });
};

module.exports = {
   reserveBooks,
    deleteBook,
    getAllBooks,
     updateBooks,
     createBook };


     // Debug fix:  
//  Changed const reservedCount to let so it can be change inside the loop.  
//  Added getAllBooks and updateBooks functions to the controller 
//    so that all routes in bookRoutes work without errors.  
//  Ensures reserve, delete, update, and get routes now function correctly.