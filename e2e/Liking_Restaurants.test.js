const assert = require('assert');

Feature('Liking Restaurants');

Scenario('liking one restaurant and dislike it', async ({ I }) => {
  // Menjalankan skenario dari halaman utama
  I.amOnPage('/');
  // Memastikan ada elemen '.restaurant-card a' (link restaurant)
  I.seeElement('.restaurant-card a');
  // Mengambil teks dari link pertama yang ditemukan
  const firstRestaurant = locate('.restaurant-card a').first();
  const restaurantName = await I.grabTextFrom(firstRestaurant);
  // Mengklik link restaurant pertama
  I.click(firstRestaurant);
  // Memastikan tombol favorit ('.favorite-button') ada
  I.seeElement('.favorite-button');
  // Mengklik tombol favorit
  I.click('.favorite-button');
  
  // Memastikan kita di halaman '/favorite'
  I.amOnPage('/favorite');
  // Memastikan tidak ada teks 'Tidak ada restoran untuk ditampilkan'
  I.dontSee('Tidak ada restoran untuk ditampilkan', '.restaurants');
  // Memastikan ada elemen '.restaurant-card' di halaman '/favorite'
  I.seeElement('.restaurant-card', '.restaurants');
  // Mengklik link restaurant yang sudah di-like untuk menuju halaman detail
  I.click('.restaurant-card a');

  // Menunggu halaman detail dimuat
  I.waitInUrl('/detail');

  // Mengklik tombol favorit di halaman detail untuk unlike restaurant
  I.seeElement('.favorite-button');
  I.click('.favorite-button');

  // Kembali ke halaman '/favorite'
  I.amOnPage('/favorite');
  
  // Memastikan teks 'Tidak ada restoran untuk ditampilkan' muncul karena tidak ada restaurant yang dilike
  I.see('Tidak ada restoran untuk ditampilkan', '.restaurants');
});
