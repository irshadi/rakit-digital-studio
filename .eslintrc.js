module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  plugins: ['@typescript-eslint', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:prettier/recommended', // integrates Prettier with ESLint
    'next/core-web-vitals',
  ],
  rules: {
    'prettier/prettier': ['error', { endOfLine: 'auto' }],
  },
  settings: {
    react: { version: 'detect' },
  },
};
