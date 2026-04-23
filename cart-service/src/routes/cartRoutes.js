const express = require('express');
const { getCart, addToCart, removeFromCart, clearCart } = require('../controllers/cartController');

const router = express.Router();

router.get('/:userId', getCart);
router.post('/add', addToCart);
router.post('/remove', removeFromCart);
router.post('/clear', clearCart);

module.exports = router;
