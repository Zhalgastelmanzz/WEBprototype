// Проверка статуса входа (для всех страниц)
function updateNav() {
  const loggedIn = !!getToken();
  document.getElementById('loginLink')?.classList.toggle('d-none', loggedIn);
  document.getElementById('logoutLink')?.classList.toggle('d-none', !loggedIn);
}

document.getElementById('logoutLink')?.addEventListener('click', e => {
  e.preventDefault();
  removeToken();
  window.location.href = 'login.html';
});

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const data = await apiRequest('/auth/login', 'POST', { email, password });
      setToken(data.token);
      showAlert('Успешный вход!');
      setTimeout(() => window.location.href = 'index.html', 800);
    } catch (err) {
      showAlert(err.message, 'danger');
    }
  });
}

// Register
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const data = await apiRequest('/auth/register', 'POST', { name, email, password });
      setToken(data.token);
      showAlert('Регистрация успешна!');
      setTimeout(() => window.location.href = 'index.html', 800);
    } catch (err) {
      showAlert(err.message, 'danger');
    }
  });
}

// Инициализация навигации при загрузке
document.addEventListener('DOMContentLoaded', updateNav);