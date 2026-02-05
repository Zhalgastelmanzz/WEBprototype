// src/routes/test.js
import express from 'express';
import User from '../models/User.js';
import Game from '../models/Game.js';
import Category from '../models/Category.js';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';

const router = express.Router();

// Тестовый маршрут — сколько пользователей в базе
router.get('/users/count', async (req, res) => {
  try {
    const count = await User.countDocuments();
    res.json({ usersCount: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Тестовый маршрут — все игры (ограничим 5 штук для начала)
router.get('/games', async (req, res) => {
  try {
    const games = await Game.find().limit(5);
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Тестовый маршрут — все категории
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Тестовый маршрут — корзины (только количество)
router.get('/carts/count', async (req, res) => {
  try {
    const count = await Cart.countDocuments();
    res.json({ cartsCount: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;