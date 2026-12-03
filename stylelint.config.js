/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Safari before 18 only knows these prefixed: keep them next to the standard property
    'property-no-vendor-prefix': [
      true,
      { ignoreProperties: ['-webkit-backdrop-filter', '-webkit-background-clip'] },
    ],
  },
  overrides: [
    // Lint the <style> blocks of Astro components
    { files: ['**/*.astro'], customSyntax: 'postcss-html' },
  ],
  // Legacy stylesheets are split and rewritten during Phase 3
  ignoreFiles: ['dist/**', 'public/**', 'src/legacy/**', 'tools/**', 'scratch/**'],
};
