# Restaurant Catalogue - PWA & Testing Implementation 🍽️

A high-performance **Progressive Web Application (PWA)** designed to verify comprehensive software engineering skills. This project focuses on **Automated Testing** (Unit, Integration, & E2E), **Performance Optimization**, and **Offline Capabilities**.

![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![CodeceptJS](https://img.shields.io/badge/CodeceptJS-FA5B35?style=for-the-badge&logo=codeceptjs&logoColor=white)
![Webpack](https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Workbox-blue?style=for-the-badge)

## 🚀 Key Engineering Features

### 1. Automated Testing Strategy 🛡️
Unlike standard web apps, this project implements a robust testing pyramid:
* **Unit & Integration Testing:** Implemented using **Jest** to ensure logic reliability.
* **End-to-End (E2E) Testing:** Implemented using **CodeceptJS** and **Puppeteer** to simulate real user scenarios (e.g., Liking/Unliking a restaurant).

### 2. Progressive Web App (PWA) ⚡
* **Offline First:** Uses **Service Workers (Workbox)** and **Cache API** to serve content even without an internet connection.
* **Local Database:** Utilizes **IndexedDB** to store "Favorite Restaurants" persistently in the browser.

### 3. Performance Optimization 🚀
* **Code Splitting:** Configured via Webpack to load chunks on demand.
* **Image Optimization:** Automated compression using `image-webpack-loader`.
* **Minification:** CSS and JS minification for faster load times.

## 🛠️ Tech Stack

* **Language:** JavaScript (ES6+).
* **Bundler:** Webpack 5.
* **Testing:** Jest, CodeceptJS, Puppeteer.
* **Database:** IndexedDB (Client-side).
* **Quality:** ESLint (Airbnb Style Guide).

## 💻 How to Run

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/SultanNabil2002/restaurant-apps-pwa.git](https://github.com/SultanNabil2002/restaurant-apps-pwa.git)
    cd restaurant-apps-pwa
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run start-dev
    ```

4.  **Run Tests (The Cool Part):**
    * To run Unit Tests:
        ```bash
        npm run test
        ```
    * To run E2E Tests:
        ```bash
        npm run e2e
        ```

---
*Created by Sultan Nabil as a Final Project for Front-End Expert Certification.*
