const { body, param, validationResult } = require('express-validator');

const GENRES = ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Other'];

const handleValidation = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors: result.array().map((e) => ({ field: e.path, message: e.msg })),
  });
};

const idRule = param('id').isMongoId().withMessage('Invalid book id');

const fields = (optional) => {
  const wrap = (chain) => (optional ? chain.optional() : chain);
  return [
    wrap(body('title')).trim().isLength({ min: 2, max: 150 }).withMessage('Title must be 2-150 characters'),
    wrap(body('author')).trim().notEmpty().withMessage('Author is required'),
    wrap(body('isbn')).trim().notEmpty().withMessage('ISBN is required'),
    wrap(body('price')).isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('genre').optional().isIn(GENRES).withMessage(`Genre must be one of: ${GENRES.join(', ')}`),
    body('publishedYear').optional().isInt({ min: 1000, max: new Date().getFullYear() }).withMessage('Invalid published year'),
    body('inStock').optional().isBoolean().withMessage('inStock must be true or false'),
  ];
};

exports.validateCreate = [...fields(false), handleValidation];
exports.validateUpdate = [idRule, ...fields(true), handleValidation];
exports.validateId = [idRule, handleValidation];
