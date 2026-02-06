async function loadCatalog() {
  const container = document.getElementById('gamesList');
  if (!container) return;

  container.innerHTML = '<p class="text-center">Загрузка...</p>';

  try {
    const games = await apiRequest('/games');

    if (games.length === 0) {
      container.innerHTML = '<p class="text-center">Игр пока нет</p>';
      return;
    }

    container.innerHTML = games.map(game => `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${game.image || 'https://via.placeholder.com/400x220?text=' + encodeURIComponent(game.name)}" 
               class="card-img-top" alt="${game.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${game.name}</h5>
            <p class="card-text flex-grow-1">${game.description?.substring(0, 80) || 'Описание отсутствует'}...</p>
            <div class="mt-auto">
              <p class="fw-bold fs-5 mb-2">${game.price} ₸</p>
              <button class="btn btn-success w-100 add-to-cart" data-id="${game._id}">
                В корзину
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Обработчики кнопок "В корзину"
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        try {
          await apiRequest('/cart/add', 'POST', { gameId: id, quantity: 1 });
          showAlert('Добавлено в корзину!');
        } catch (err) {
          showAlert(err.message, 'danger');
        }
      });
    });

  } catch (err) {
    container.innerHTML = `<p class="text-danger text-center">Ошибка: ${err.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', loadCatalog);