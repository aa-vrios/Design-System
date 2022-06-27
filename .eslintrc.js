module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    // enable parsing latest ECMAScript
    sourceType: 'module', // allow use of imports
  },
  plugins: ['@typescript-eslint', 'jest'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:jest/recommended',
    'plugin:prettier/recommended',
    'prettier',
    'plugin:storybook/recommended',
  ],
  rules: {
    // here add any ESlint rules to overwrite those
    // from the recommended extensions
    'prettier/prettier': [
      'error',
      {
        endOfLine: 'lf',
        tabWidth: 2,
      },
    ],
  },
};
