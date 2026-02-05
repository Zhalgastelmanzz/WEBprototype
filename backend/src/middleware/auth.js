import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    console.log('Нет токена в заголовке');
    return res.status(401).json({ message: 'Нет токена, доступ запрещён' });
  }

  console.log('Получен токен (первые 20 символов):', token.substring(0, 20) + '...');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Токен успешно верифицирован');
    console.log('Полный decoded payload:', JSON.stringify(decoded, null, 2));
    console.log('ID пользователя из токена:', decoded.user.id);
    console.log('Тип id:', typeof decoded.user.id);
    req.user = decoded.user;  // ← ИЗМЕНЕНИЕ ЗДЕСЬ!
    next();
  } catch (err) {
    console.error('Ошибка верификации токена:', err.name, err.message);
    res.status(401).json({ message: 'Токен недействителен' });
  }
};

export default authMiddleware;