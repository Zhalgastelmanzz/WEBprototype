// src/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';  // ← вот здесь
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import cartRoutes from './routes/carts.js';
import orderRoutes from './routes/orders.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/orders', orderRoutes);
// Подключаем базу ПЕРЕД запуском сервера
connectDB();

app.get('/', (req, res) => {
  res.json({ message: 'API Crown работает' });
});

const PORT = process.env.PORT || 5001;
// ... весь предыдущий код ...

// Подключаем тестовые маршруты
import testRoutes from './routes/test.js';
app.use('/api/test', testRoutes);

// ... app.listen ...
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
