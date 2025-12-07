// jest.config.js
module.exports = {
  /**
   * For a detailed explanation regarding each configuration property, visit:
   * https://jestjs.io/docs/configuration
   */
  preset: 'jest-puppeteer',
  testTimeout: 30000,
  testMatch: [
    "**/tests/**/*.js"
  ],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
};
