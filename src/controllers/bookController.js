const Book = require('../models/Book');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const notFoundError = () => {
  const err = new Error('Book not found');
  err.statusCode = 404;
  return err;
};

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/books
exports.createBook = asyncHandler(async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json({ success: true, message: 'Book created', data: book });
});

// GET /api/books?genre=&author=&inStock=&search=&sort=&page=&limit=
exports.getBooks = asyncHandler(async (req, res) => {
  const { genre, author, inStock, search, sort = '-createdAt', page = 1, limit = 10 } = req.query;

  const filter = {};
  if (genre) filter.genre = genre;
  if (author) filter.author = new RegExp(escapeRegex(author), 'i');
  if (inStock !== undefined) filter.inStock = inStock === 'true';
  if (search) filter.title = new RegExp(escapeRegex(search), 'i');

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const [books, total] = await Promise.all([
    Book.find(filter)
      .sort(String(sort).split(',').join(' '))
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Book.countDocuments(filter),
  ]);

  res.json({
    success: true,
    count: books.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: books,
  });
});

// GET /api/books/:id
exports.getBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) throw notFoundError();
  res.json({ success: true, data: book });
});

// PUT /api/books/:id
exports.updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!book) throw notFoundError();
  res.json({ success: true, message: 'Book updated', data: book });
});

// DELETE /api/books/:id
exports.deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) throw notFoundError();
  res.json({ success: true, message: 'Book deleted', data: {} });
});
