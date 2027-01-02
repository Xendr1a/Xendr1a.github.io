import { defineConfig } from 'astro/config';

// Lavender Mist code themes: muted lavender keywords, blush strings and numerals, mist-slate functions.
const lavenderLight = {
  name: 'lavender-light',
  type: 'light',
  colors: {
    'editor.background': '#F7F2FA',
    'editor.foreground': '#393340',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#776B83', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'keyword.control', 'keyword.operator', 'keyword.other'], settings: { foreground: '#78668F' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#8E5E73' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: '#995A74' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#5C688C' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#6D5D96' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name'], settings: { foreground: '#8E5E73' } },
    { scope: ['variable', 'variable.other', 'variable.parameter'], settings: { foreground: '#393340' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#5B5368' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#B23A52' } },
  ],
};

const lavenderDark = {
  name: 'lavender-dark',
  type: 'dark',
  colors: {
    'editor.background': '#1D1823',
    'editor.foreground': '#DDD5E5',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#A99FB6', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'keyword.control', 'keyword.operator', 'keyword.other'], settings: { foreground: '#CCB9DF' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#DDB4C8' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: '#E1B6CA' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#BFCBE8' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#D6BDEC' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name'], settings: { foreground: '#DDB4C8' } },
    { scope: ['variable', 'variable.other', 'variable.parameter'], settings: { foreground: '#DDD5E5' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#B6ACC4' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#F08CA4' } },
  ],
};

export default defineConfig({
  site: 'https://xendr1a.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: {
      themes: { light: lavenderLight, dark: lavenderDark },
      wrap: true,
    },
  },
});
