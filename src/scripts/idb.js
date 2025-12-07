import { openDB } from 'idb';

const dbPromise = openDB('restaurant-favorites', 1, {
  upgrade(db) {
    db.createObjectStore('restaurants', { keyPath: 'id' });
  },
});

export async function getFavorite(id) {
  return (await dbPromise).get('restaurants', id);
}

export async function getAllFavorites() {
  return (await dbPromise).getAll('restaurants');
}

export async function addFavorite(restaurant) {
  return (await dbPromise).put('restaurants', restaurant);
}

export async function deleteFavorite(id) {
  return (await dbPromise).delete('restaurants', id);
}
