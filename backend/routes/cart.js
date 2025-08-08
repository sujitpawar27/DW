const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const cartController = require('../controllers/cartController');

const router = express.Router();

router.use(protect);

router.get('/', cartController.getCart);
router.post('/', [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], cartController.addToCart);
router.put('/:id', [
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], cartController.updateCartItem);
router.delete('/:id', cartController.removeCartItem);
router.delete('/', cartController.clearCart);

module.exports = router;
