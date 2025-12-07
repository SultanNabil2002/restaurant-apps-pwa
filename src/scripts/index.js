import 'regenerator-runtime';
import '../styles/main.css';
import '../styles/second.css';
import BASE_URL from '../services/api';
import swRegister from '../sw-register';
import { getAllFavorites } from './idb';

const IMAGE_BASE_URL = `${BASE_URL}/images/medium/`;

async function fetchData() {
  try {
    const response = await fetch(`${BASE_URL}/list`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
    return null;
  }
}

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
      <img class="lazy" data-src="${IMAGE_BASE_URL + restaurant.pictureId}" alt="${restaurant.name}">
      <h2>${restaurant.name}</h2>
      <p>City: ${restaurant.city}</p>
      <p>Rating: ${restaurant.rating}</p>
      <a href="detail.html?id=${restaurant.id}" class="cta">Detail</a>
    `;
    restaurantsContainer.appendChild(card);
  });

  // Implement lazy loading for images
  const lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
  if ('IntersectionObserver' in window) {
    const lazyImageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const lazyImage = entry.target;
          lazyImage.src = lazyImage.dataset.src;
          lazyImage.classList.remove('lazy');
          lazyImageObserver.unobserve(lazyImage);
        }
      });
    });

    lazyImages.forEach((lazyImage) => {
      lazyImageObserver.observe(lazyImage);
    });
  }
}

const heroImages = [
  { small: '/images/heros/hero-image_1_small.jpg', large: '/images/heros/hero-image_1_large.jpg' },
  { small: '/images/heros/hero-image_2_small.jpg', large: '/images/heros/hero-image_2_large.jpg' },
  { small: '/images/heros/hero-image_3_small.jpg', large: '/images/heros/hero-image_3_large.jpg' },
  { small: '/images/heros/hero-image_4_small.jpg', large: '/images/heros/hero-image_4_large.jpg' },
];

let currentHeroIndex = 0;
const prevHeroButton = document.getElementById('prevHero');
const nextHeroButton = document.getElementById('nextHero');

function updateHeroImage() {
  const currentHeroSourceSmall = document.getElementById('currentHeroSourceSmall');
  const currentHeroSourceLarge = document.getElementById('currentHeroSourceLarge');
  const currentHeroImg = document.getElementById('currentHero'); // Rename the variable to avoid conflict

  currentHeroSourceSmall.srcset = heroImages[currentHeroIndex].small;
  currentHeroSourceLarge.srcset = heroImages[currentHeroIndex].large;
  currentHeroImg.src = heroImages[currentHeroIndex].large;
  currentHeroImg.alt = `Hero Image ${currentHeroIndex + 1}`;
}

prevHeroButton.addEventListener('click', () => {
  currentHeroIndex = (currentHeroIndex - 1 + heroImages.length) % heroImages.length;
  updateHeroImage();
});

nextHeroButton.addEventListener('click', () => {
  currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
  updateHeroImage();
});

async function init() {
  const data = await fetchData();
  if (data && data.restaurants) {
    renderRestaurants(data.restaurants);
  } else {
    const restaurantsContainer = document.querySelector('.restaurants');
    restaurantsContainer.innerHTML = 'Tidak ada restoran untuk ditampilkan';
  }
}

// Register service worker on page load
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    swRegister(); // Call the function to register the service worker
  });
}

init();

// Event listeners for the menu and hero section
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
