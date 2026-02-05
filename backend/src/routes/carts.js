// src/routes/carts.js
import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  getMyCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from '../controllers/cartController.js';

const router = express.Router();

router.use(authMiddleware); // все роуты защищены

router.get('/me', getMyCart);
router.post('/add', addToCart);
router.put('/:itemId', updateCartItem);
router.delete('/:itemId', removeFromCart);
router.delete('/', clearCart);

export default router;