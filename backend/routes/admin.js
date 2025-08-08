const express = require('express');
const { body } = require('express-validator');
const { protect, admin } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/orders', adminController.getAllOrders);
router.get('/orders/:id', adminController.getOrderById);
router.put('/orders/:id/status', [
  body('status').isIn(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid status value')
], adminController.updateOrderStatus);
router.get('/stats', adminController.getStats);

module.exports = router;
