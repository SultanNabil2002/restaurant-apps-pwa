import 'regenerator-runtime';
import '../styles/main.css';
import '../styles/second.css';
import { getAllFavorites } from './idb';

const IMAGE_BASE_URL = 'https://restaurant-api.dicoding.dev/images/medium/';

function renderRestaurants(restaurants) {
  const restaurantsContainer = document.querySelector('.restaurants');
  restaurantsContainer.innerHTML = '';

  if (restaurants.length === 0) {
    restaurantsContainer.innerHTML = 'Tidak ada restoran untuk ditampilkan';
    return; // Keluar dari fungsi jika tidak ada restoran
  }

  restaurants.forEach((restaurant) => {
    const card = document.createElement('div');
    card.classList.add('restaurant-card');
    card.innerHTML = `
      <img src="${IMAGE_BASE_URL + restaurant.pictureId}" alt="${restaurant.name}">
      <h2>${restaurant.name}</h2>
      <p>City: ${restaurant.city}</p>
      <p>Rating: ${restaurant.rating}</p>
      <a href="detail.html?id=${restaurant.id}" class="cta">Detail</a>
    `;
    restaurantsContainer.appendChild(card);
  });
}

async function init() {
  const restaurants = await getAllFavorites();
  renderRestaurants(restaurants);
}

init();

const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');
const sidebarClose = document.querySelector('.sidebar-close');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  sidebar.classList.toggle('active');
});

sidebarClose.addEventListener('click', () => {
  menuToggle.classList.remove('active');
  sidebar.classList.remove('active');
});

// Accessibility: Show "Skip to Content" link when tabbing
document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (key === 'Tab') {
    const skipToContent = document.getElementById('skipToContent');
    skipToContent.classList.remove('visually-hidden');
  }
});
