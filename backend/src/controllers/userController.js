// src/controllers/userController.js
import User from '../models/User.js';
import mongoose from 'mongoose';

export const getProfile = async (req, res) => {
  console.log('Ищем пользователя по id:', req.user.id);  // отладка

  try {
    const user = await User.findById(
      new mongoose.Types.ObjectId(req.user.id)
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    });
  } catch (err) {
    console.error('Ошибка в getProfile:', err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const updateProfile = async (req, res) => {
  const { username, email } = req.body;

  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }

    // Обновляем только если поля пришли
    if (username) user.username = username;
    if (email) user.email = email;

    await user.save();

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};
