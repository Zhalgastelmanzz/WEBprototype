// src/controllers/cartController.js
import Cart from '../models/Cart.js';
import Game from '../models/Game.js';

export const getMyCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const addToCart = async (req, res) => {
  const { gameId, title, price, image, quantity = 1 } = req.body;

  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Проверяем, есть ли уже такая игра
    const existingItem = cart.items.find(item => item.gameId === gameId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ gameId, title, price, image, quantity });
    }

    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const updateCartItem = async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: 'Корзина не найдена' });
    }

    const item = cart.items.id(itemId);

    if (!item) {
      return res.status(404).json({ message: 'Товар не найден в корзине' });
    }

    item.quantity = quantity;
    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const removeFromCart = async (req, res) => {
  const { itemId } = req.params;

  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: 'Корзина не найдена' });
    }

    // Фильтруем массив — удаляем элемент по _id
    cart.items = cart.items.filter(item => item._id.toString() !== itemId);

    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};
export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: 'Корзина не найдена' });
    }

    cart.items = [];
    cart.updatedAt = Date.now();
    await cart.save();

    res.json({ message: 'Корзина очищена', cart });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};