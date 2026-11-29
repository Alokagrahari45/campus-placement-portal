module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['src/**/*.js', '!src/tests/**', '!src/server.js'],
  testTimeout: 30000,
  setupFilesAfterFramework: [],
};
