// src/controllers/orderController.js
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

export const createOrder = async (req, res) => {
  try {
    // Находим корзину пользователя
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Корзина пуста' });
    }

    // Вычисляем общую сумму
    const totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Создаём новый заказ
    const order = new Order({
      user: req.user.id,
      items: cart.items.map(item => ({
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      totalPrice,
      status: 'pending'  // начальный статус
    });

    await order.save();

    // Очищаем корзину после создания заказа
    cart.items = [];
    cart.updatedAt = Date.now();
    await cart.save();

    res.status(201).json({
      message: 'Заказ успешно создан',
      order
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });

    if (!order) {
      return res.status(404).json({ message: 'Заказ не найден или не принадлежит вам' });
    }

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });

    if (!order) {
      return res.status(404).json({ message: 'Заказ не найден' });
    }

    if (order.status === 'paid' || order.status === 'delivered') {
      return res.status(400).json({ message: 'Нельзя отменить оплаченный или доставленный заказ' });
    }

    order.status = 'cancelled';
    order.updatedAt = Date.now();
    await order.save();

    res.json({ message: 'Заказ отменён', order });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};