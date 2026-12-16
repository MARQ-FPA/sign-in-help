import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

// Same shape as mtc-frontend's root config, trimmed to one app.
export default tseslint.config(
  { ignores: ['dist/**', 'coverage/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      // MUI 9 Typography ignores a palette path on `color` (mtc-frontend #612).
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "JSXOpeningElement[name.name=/^(Typography|DialogContentText)$/] > JSXAttribute[name.name='color'] Literal[value=/^[a-zA-Z]+\\.[a-zA-Z0-9]+$/]",
          message:
            'MUI 9 ignores a palette path on this prop. Use a named value (color="textSecondary") or sx={{ color: \'text.secondary\' }}.',
        },
      ],
    },
  },
  {
    // Vendored verbatim from @marq-fpa/theme; linted upstream.
    files: ['src/theme/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  prettier,
);
