
const prisma = require('./lib/prisma');

// GET semua buku
exports.getAllBooks = async (req, res) => {
try {
    const books = await prisma.book.findMany({
        orderBy: { createdAt: 'desc' }
    });
    res.json(books);
} catch (error) {
    res.status(500).json({ error: 'Failed to fetch books' });
}
};

// GET satu buku berdasarkan ID
exports.getBookById = async (req, res) => {
try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
        where: { id: parseInt(id) }
    });

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
    } catch (error) {
    res.status(500).json({ error: 'Failed to fetch book' });
    } 
};

// POST - Create buku baru
exports.createBook = async (req, res) => {
try {
    const { title, author, description, coverImage, year } = req.body;

    if (!title || !author) {
        return res.status(400).json({ 
        error: 'Title and author are required' 
    });
    }

    const book = await prisma.book.create({
    data: {
        title,
        author,
        description: description || null,
        coverImage: coverImage || null,
        year: year ? parseInt(year) : null
        }
    });

    res.status(201).json(book);
} catch (error) {
    res.status(500).json({ error: 'Failed to create book' });
}
};

// PUT - Update buku
exports.updateBook = async (req, res) => {
try {
    const { id } = req.params;
    const { title, author, description, coverImage, year } = req.body;

    if (!title || !author) {
    return res.status(400).json({ 
        error: 'Title and author are required' 
    });
    }

    const book = await prisma.book.update({
    where: { id: parseInt(id) },
    data: {
        title,
        author,
        description: description || null,
        coverImage: coverImage || null,
        year: year ? parseInt(year) : null
        }
    });

    res.json(book);
} catch (error) {
    if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.status(500).json({ error: 'Failed to update book' });
}
};

// DELETE - Hapus buku
exports.deleteBook = async (req, res) => {
try {
    const { id } = req.params;

    await prisma.book.delete({
        where: { id: parseInt(id) }
    });

    res.json({ message: 'Book deleted successfully' });
} catch (error) {
    if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.status(500).json({ error: 'Failed to delete book' });
}
};