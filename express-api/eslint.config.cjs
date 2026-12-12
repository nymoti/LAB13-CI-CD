const globals = require('globals');

module.exports = [{
  files: ['src/**/*.js'],
  languageOptions: { globals: globals.node, sourceType: 'commonjs' },
  rules: {
    'no-undef': 'error',
    'no-unreachable': 'error',
    'no-dupe-keys': 'error',
  },
}];
