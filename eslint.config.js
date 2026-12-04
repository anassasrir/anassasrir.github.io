// @ts-check
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: [
      'dist/',
      '.astro/',
      'playwright-report/',
      'test-results/',
      // Legacy site, rewritten during Phase 3
      'public/',
      // Personal tooling
      'tools/',
      'scratch/',
      'chat/.generated/',
      'chat/.wrangler/',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    files: ['*.{js,mjs,ts}', 'tests/**/*.ts', 'chat/build/**/*.ts'],
    languageOptions: { globals: globals.node },
  },
);
