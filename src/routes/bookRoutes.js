const router = require('express').Router();
const c = require('../controllers/bookController');
const { validateCreate, validateUpdate, validateId } = require('../middleware/validate');

router.route('/').get(c.getBooks).post(validateCreate, c.createBook);
router.route('/:id').get(validateId, c.getBook).put(validateUpdate, c.updateBook).delete(validateId, c.deleteBook);

module.exports = router;
