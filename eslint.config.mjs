import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import importPlugin from 'eslint-plugin-import'
import tailwind from 'eslint-plugin-tailwindcss'
import { parser } from 'typescript-eslint'

// Flat config files don't cascade, so worktrees never pick up a parent config
const eslintConfig = defineConfig([
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  ...nextVitals,
  js.configs.recommended,
  { rules: importPlugin.flatConfigs.recommended.rules },
  ...nextTs,
  ...tailwind.configs['flat/recommended'],
  prettier,
  {
    files: ['**/*.{js,jsx,mjs,ts,tsx}'],
    languageOptions: {
      parser
    },
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      // Unused catch (error: any) bindings are house style
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
      // The typescript-eslint version above also covers the .js models
      'no-unused-vars': 'off',
      'import/order': [
        'error',
        {
          alphabetize: { order: 'asc', caseInsensitive: true },
          'newlines-between': 'always',
          groups: [
            'builtin',
            'external',
            'index',
            'parent',
            'internal',
            'sibling'
          ]
        }
      ],
      'react/function-component-definition': [
        'warn',
        {
          namedComponents: 'arrow-function'
        }
      ],
      'react/jsx-sort-props': [
        'error',
        {
          ignoreCase: true,
          reservedFirst: true,
          callbacksLast: true,
          shorthandFirst: true
        }
      ],
      'tailwindcss/no-custom-classname': [
        'warn',
        { whitelist: ['bx', 'bx.*'] }
      ],
      'react-hooks/exhaustive-deps': 'warn'
    }
  },
  {
    // Tailwind 3 loads plugins with require(), kutty has no types to import
    files: ['tailwind.config.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off'
    }
  }
])

export default eslintConfig
