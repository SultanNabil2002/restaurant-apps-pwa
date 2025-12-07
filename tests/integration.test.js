import 'fake-indexeddb/auto';
import { openDB } from 'idb';
import { addFavorite, getFavorite, deleteFavorite, getAllFavorites } from '../src/scripts/idb';

// Contoh test untuk memastikan IndexedDB berfungsi
describe('Favorite Restaurant Idb Contract Test Implementation', () => {
  const favoriteRestaurant = {
    id: 'rqdv5juczeskfw1e867',
    name: 'Melting Pot',
    city: 'Medan',
    rating: 4.2,
    description: 'Lorem ipsum dolor sit amet.',
  };

  it('should be able to add favorite restaurant', async () => {
    await addFavorite(favoriteRestaurant);
    const restaurant = await getFavorite(favoriteRestaurant.id);
    expect(restaurant).toEqual(favoriteRestaurant);
  });

  it('should be able to delete favorite restaurant', async () => {
    await addFavorite(favoriteRestaurant);
    await deleteFavorite(favoriteRestaurant.id);
    const restaurant = await getFavorite(favoriteRestaurant.id);
    expect(restaurant).toBeUndefined();
  });

  it('should be able to get all favorite restaurants', async () => {
    await addFavorite(favoriteRestaurant);
    const restaurants = await getAllFavorites();
    expect(restaurants).toEqual([favoriteRestaurant]);
  });
});
