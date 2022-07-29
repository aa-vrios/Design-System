// eslint-disable-next-line no-undef
module.exports = {
  // Type check TypeScript files
  '**/*.(ts|tsx)': () => 'npx tsc',

  // Lint then format TypeScript and JavaScript files
  '**/*.(ts|tsx|js)': (filenames) => [
    `eslint --fix`,
    `prettier --write ${filenames.join(' ')}`,
  ],

  // Format MarkDown and JSON
  '**/*.(md|json)': (filenames) => `prettier --write ${filenames.join(' ')}`,
};
