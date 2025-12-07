import 'regenerator-runtime';
import '../styles/main.css';
import '../styles/second.css';
import { getFavorite, addFavorite, deleteFavorite } from './idb';

const BASE_URL = 'https://restaurant-api.dicoding.dev';
const IMAGE_BASE_URL = `${BASE_URL}/images/medium/`;

async function fetchRestaurantDetail(id) {
  try {
    const response = await fetch(`${BASE_URL}/detail/${id}`);
    const data = await response.json();
    return data.restaurant;
  } catch (error) {
    console.error('Error fetching restaurant detail:', error);
    return null; // Handle error case
  }
}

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

function renderRestaurantDetail(restaurant) {
  if (!restaurant) {
    const restaurantNameElement = document.getElementById('restaurant-name');
    restaurantNameElement.innerHTML = 'Informasi restoran tidak tersedia';
    return;
  }

  document.getElementById('restaurant-name').innerHTML = `<h2>${restaurant.name}</h2>`;
  document.getElementById('restaurant-image').innerHTML = `<img src="${IMAGE_BASE_URL + restaurant.pictureId}" alt="${restaurant.name}">`;
  document.getElementById('restaurant-address').innerHTML = `<p><strong>Address:</strong> ${restaurant.address}</p>`;
  document.getElementById('restaurant-city').innerHTML = `<p><strong>City:</strong> ${restaurant.city}</p>`;
  document.getElementById('restaurant-description').innerHTML = `<p>${restaurant.description}</p>`;

  const foods = restaurant.menus.foods.map((food) => `<li>${food.name}</li>`).join('');
  const drinks = restaurant.menus.drinks.map((drink) => `<li>${drink.name}</li>`).join('');
  document.getElementById('restaurant-foods').innerHTML = `<h3>Foods</h3><ul>${foods}</ul>`;
  document.getElementById('restaurant-drinks').innerHTML = `<h3>Drinks</h3><ul>${drinks}</ul>`;

  const reviews = restaurant.customerReviews.map((review) => `
    <div class="review">
      <p><strong>${review.name}</strong> (${review.date}):</p>
      <p>${review.review}</p>
    </div>
  `).join('');
  document.getElementById('restaurant-reviews').innerHTML = `<h2>Customer Reviews</h2>${reviews}`;
}

async function renderFavoriteButton(restaurant) {
  const favoriteButtonContainer = document.querySelector('.favorite-button-container');
  favoriteButtonContainer.innerHTML = '';

  const favoriteButton = document.createElement('button');
  favoriteButton.classList.add('favorite-button');

  const isFavorite = await getFavorite(restaurant.id);
  favoriteButton.innerHTML = '<span class="heart-icon">&hearts;</span>';
  if (isFavorite) {
    favoriteButton.querySelector('.heart-icon').classList.add('liked');
  }

  favoriteButton.addEventListener('click', async () => {
    const isFavoriteNow = await getFavorite(restaurant.id);
    if (isFavoriteNow) {
      await deleteFavorite(restaurant.id);
      favoriteButton.querySelector('.heart-icon').classList.remove('liked');
    } else {
      await addFavorite(restaurant);
      favoriteButton.querySelector('.heart-icon').classList.add('liked');
    }
  });

  favoriteButtonContainer.appendChild(favoriteButton);
}

function positionFavoriteButton() {
  const favoriteButton = document.querySelector('.favorite-button');
  if (favoriteButton) {
    favoriteButton.style.backgroundColor = '#ff6347';
    favoriteButton.style.color = 'white';
    favoriteButton.style.padding = '10px 20px';
    favoriteButton.style.border = 'none';
    favoriteButton.style.cursor = 'pointer';
    favoriteButton.style.borderRadius = '4px';
    favoriteButton.style.position = 'fixed';
    favoriteButton.style.bottom = '20px';
    favoriteButton.style.right = '20px';
    favoriteButton.style.zIndex = '1000';
    favoriteButton.style.minWidth = '44px';
    favoriteButton.style.minHeight = '44px';
    favoriteButton.style.width = '44px';
    favoriteButton.style.height = '44px';
  }
}

async function init() {
  const urlParams = new URLSearchParams(window.location.search);
  const restaurantId = urlParams.get('id');
  const restaurant = await fetchRestaurantDetail(restaurantId);

  if (!restaurant) {
    const restaurantNameElement = document.getElementById('restaurant-name');
    restaurantNameElement.innerHTML = 'Informasi restoran tidak tersedia';
    return;
  }

  renderRestaurantDetail(restaurant);
  await renderFavoriteButton(restaurant);
  positionFavoriteButton();

  // Insert "Skip to Content" link
  const body = document.querySelector('body');
  const skipToContent = document.createElement('a');
  skipToContent.href = '#main';
  skipToContent.className = 'skip-to-content visually-hidden';
  skipToContent.id = 'skipToContent';
  skipToContent.innerText = 'Skip to Content';
  body.insertBefore(skipToContent, body.firstChild);
}

// Accessibility: Show "Skip to Content" link when tabbing
document.addEventListener('keydown', (event) => {
  const { key } = event;
  if (key === 'Tab') {
    const skipToContent = document.getElementById('skipToContent');
    skipToContent.classList.remove('visually-hidden');
  }
});

init();
