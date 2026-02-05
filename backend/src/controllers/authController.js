// src/controllers/authController.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Валидация входных данных (можно вынести в middleware позже)
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Заполните все поля' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Пароль должен быть минимум 6 символов' });
    }

    // Нормализация email
    const normalizedEmail = email.trim().toLowerCase();

    // Проверка на существование
    let user = await User.findOne({ email: normalizedEmail });
    if (user) {
      return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
    }

    // Хэшируем пароль
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Создаём пользователя
    user = new User({
      username: username.trim(),
      email: normalizedEmail,
      password: hashedPassword
    });

    await user.save();

    // Генерируем JWT
    const payload = {
      user: {
        id: user._id.toString(),
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '7d' },
      (err, token) => {
        if (err) {
          console.error('Ошибка генерации токена:', err);
          return res.status(500).json({ message: 'Ошибка сервера' });
        }
        res.status(201).json({ token });
      }
    );
  } catch (err) {
    console.error('Ошибка регистрации:', err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};

export const login = async (req, res) => {
  let { email, password } = req.body;

  try {
    // Валидация
    if (!email || !password) {
      return res.status(400).json({ message: 'Заполните email и пароль' });
    }

    // Нормализация email
    email = email.trim().toLowerCase();

    console.log('Попытка входа:', { email });

    // Поиск пользователя
    const user = await User.findOne({ email });

    if (!user) {
      console.log('Пользователь не найден:', email);
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    console.log('Пользователь найден:', user.email);

    // Проверка пароля
    const isMatch = await bcrypt.compare(password, user.password);

    console.log('Пароль совпадает?', isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    // Генерируем JWT
    const payload = {
      user: {
        id: user._id.toString(),
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '7d' },
      (err, token) => {
        if (err) {
          console.error('Ошибка генерации токена:', err);
          return res.status(500).json({ message: 'Ошибка сервера' });
        }
        res.json({ token });
      }
    );
  } catch (err) {
    console.error('Ошибка входа:', err.message);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
};