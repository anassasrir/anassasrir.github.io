/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // The build adds the prefixes its target browsers need (a hand-written -webkit-backdrop-filter
    // even made it drop the standard property). Gradient text is the exception: it is written
    // prefixed only, the form every browser knows.
    'property-no-vendor-prefix': [true, { ignoreProperties: ['-webkit-background-clip'] }],
  },
  overrides: [
    // Lint the <style> blocks of Astro components
    {
      files: ['**/*.astro'],
      customSyntax: 'postcss-html',
      // :global() reaches markup the component does not own (HTML inserted with set:html)
      rules: { 'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }] },
    },
  ],
  // Legacy stylesheets are split and rewritten during Phase 3
  ignoreFiles: ['dist/**', 'public/**', 'src/legacy/**', 'tools/**', 'scratch/**'],
};
