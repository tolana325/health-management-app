module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'airbnb',
    'airbnb/hooks',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    'react/react-in-jsx-scope': 'off', // для React 17+
    'react/jsx-filename-extension': [1, { extensions: ['.jsx'] }],
    'import/extensions': 'off',
    'import/no-unresolved': 'off',
    'no-alert': 'off',
  },
};
