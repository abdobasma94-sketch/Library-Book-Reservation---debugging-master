const express = require("express");
const router = express.Router();
//Error: argument handler must be a function
//تم اضافة getAllBooks, updateBooks لانه تم استدعائها فى ملف الكنترولر

const { reserveBooks,
     deleteBook,
     getAllBooks, 
     updateBooks,
     createBook
       } = require("../controllers/bookController");

router.post("/books", createBook);
router.post("/books/reserve", reserveBooks);
// Added get route to update a products
router.get("/books/all", getAllBooks);
// Added PUT route to update a products
router.put("/books/:id", updateBooks);
router.delete("/books/:id", deleteBook);

module.exports = router;
