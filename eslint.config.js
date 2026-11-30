// ESLint "flat config": one file for the whole repo.
// Each object below applies rules to the files that match its `files` pattern.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  // Never lint generated or installed code.
  { ignores: ['**/node_modules', '**/dist', '**/coverage', 'server/src/db/migrations'] },

  // Base rules for all JS/TS files.
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Server + shared run in Node.
  {
    files: ['server/**/*.ts', 'shared/**/*.ts', '*.js'],
    languageOptions: { globals: globals.node },
  },

  // Client runs in the browser, with React-specific rules.
  {
    files: ['client/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // Allow `_unused` names (e.g. Express's `_req`, `_next`).
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },

  // Must be last: turns off style rules that would fight with Prettier.
  prettier,
);
