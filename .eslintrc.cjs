module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
  env: {
    es2022: true,
  },
  overrides: [
    {
      // Config files at the repo root (CommonJS)
      files: ['*.cjs', '*.js'],
      env: { node: true },
      parserOptions: { sourceType: 'script' },
    },
    {
      // Backend services (NestJS, Node.js)
      files: ['services/**/*.ts'],
      env: { node: true },
    },
    {
      // Frontend apps (React)
      files: ['apps/**/*.{ts,tsx}', 'client/**/*.{ts,tsx}'],
      env: { browser: true },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      plugins: ['react', 'react-hooks', 'jsx-a11y'],
      extends: [
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
        'plugin:jsx-a11y/recommended',
      ],
      settings: {
        react: { version: 'detect' },
      },
    },
  ],
};
