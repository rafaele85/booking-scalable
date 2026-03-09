const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'curly': ['error', 'all'],
      'prefer-arrow-callback': ['error'],
      'no-restricted-exports': ['error', { restrictDefaultExports: { direct: true } }],
      'quotes': ['error', 'single'],
    },
  },
  {
    ignores: ['**/dist/', '**/node_modules/'],
  },
);