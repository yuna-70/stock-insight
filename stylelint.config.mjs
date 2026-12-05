/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['**/node_modules/**', '**/dist/**', '**/storybook-static/**', 'app/**', 'docs/**'],
  rules: {
    // Tailwind CSS v4 전용 at-rule 허용
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'theme',
          'source',
          'utility',
          'variant',
          'custom-variant',
          'apply',
          'plugin',
          'config',
          'reference',
        ],
      },
    ],
    // @import "tailwindcss"; 및 패키지 경로 import 허용
    'import-notation': null,
    // Tailwind CSS v4 @theme modifier(--text-body--line-height 등) 허용
    'custom-property-pattern': '^([a-z][a-z0-9]*)(-{1,2}[a-z0-9]+)*$',
  },
};
