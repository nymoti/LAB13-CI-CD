module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/spec/**/*.test.cjs'],
  reporters: ['default', ['jest-junit', { outputDirectory: 'reports' }]],
};
