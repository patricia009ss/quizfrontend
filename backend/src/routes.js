
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// GET semua buku
router.get('/', bookController.getAllBooks);

// GET buku by ID
router.get('/:id', bookController.getBookById);

// POST buku baru
router.post('/', bookController.createBook);

// PUT update buku
router.put('/:id', bookController.updateBook);

// DELETE buku
router.delete('/:id', bookController.deleteBook);

module.exports = router;