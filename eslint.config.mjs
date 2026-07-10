import antfu from '@antfu/eslint-config'

export default antfu({
  type: 'app',
  typescript: true,
  formatters: true,
  astro: true,
  unocss: true,
  vue: true,
  stylistic: {
    indent: 2,
    semi: false,
    quotes: 'single',
  },
  ignores: [
    '**/*.script.astro',
    '.astro/**/*',
    '.open-api/**/**',
    './scripts/**/*',
  ],
}, {
  rules: {
    'no-console': ['error', { allow: ['debug', 'warn', 'error'] }],
    'antfu/no-top-level-await': ['off'],
    'node/no-process-env': ['error'],
    'node/prefer-global/process': ['off'],
    'ts/ban-ts-comment': 'off',
    'style/eol-last': 'off',
    'perfectionist/sort-imports': ['error', {
      tsconfigRootDir: '.',
    }],
  },
}, {
  files: ['**/*.vue'],
  rules: {
    'no-throw-literal': 'off',
    'vue/html-closing-bracket-newline': 'off',
    'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
    'vue/component-api-style': ['error', ['script-setup']],
    'vue/component-name-in-template-casing': ['error', 'PascalCase', { registeredComponentsOnly: false }],
    'vue/custom-event-name-casing': ['error', 'kebab-case', { ignores: ['/^[a-z]+(?:-[a-z]+)*:[a-z]+(?:-[a-z]+)*$/u'] }],
    'vue/define-macros-order': ['error', { order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots'] }],
    'vue/html-indent': ['off', 2, { attribute: 1, baseIndent: 1, closeBracket: 0, alignAttributesVertically: true, ignores: [] }],
    'vue/first-attribute-linebreak': ['off'],
    'vue/html-self-closing': ['error', { html: { void: 'always', normal: 'any', component: 'always' }, svg: 'always', math: 'always' }],
    'vue/multi-word-component-names': 'off',
    'vue/next-tick-style': ['error', 'promise'],
    'vue/no-empty-component-block': 'error',
    'vue/no-required-prop-with-default': ['error', { autofix: false }],
    'vue/padding-line-between-blocks': ['error', 'always'],
    'vue/prefer-define-options': 'error',
    'vue/require-default-prop': 'off',
    'vue/require-macro-variable-name': ['error', { defineProps: 'props', defineEmits: 'emit', defineSlots: 'slots', useSlots: 'slots', useAttrs: 'attrs' }],
    'vue/require-typed-ref': 'error',
    'style/indent-binary-ops': 'off',
    'no-console': 'off,',
  },
})
