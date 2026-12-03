/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  overrides: [
    // Lint the <style> blocks of Astro components
    { files: ['**/*.astro'], customSyntax: 'postcss-html' },
  ],
  // Legacy stylesheets are split and rewritten during Phase 3
  ignoreFiles: ['dist/**', 'public/**', 'src/legacy/**', 'tools/**', 'scratch/**'],
};
