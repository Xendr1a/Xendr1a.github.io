import { defineConfig } from 'astro/config';

// Lichen & Ink code themes: moss ink, verdigris keywords, ochre strings, clay numbers.
const lichenLight = {
  name: 'lichen-light',
  type: 'light',
  colors: {
    'editor.background': '#DFE7DD',
    'editor.foreground': '#2F3832',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#59685F', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'keyword.control', 'keyword.operator', 'keyword.other'], settings: { foreground: '#2E6A5D' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#75552B' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: '#86503A' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#3A5C69' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#58652F' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name'], settings: { foreground: '#86503A' } },
    { scope: ['variable', 'variable.other', 'variable.parameter'], settings: { foreground: '#2F3832' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#4D5A53' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#963A32' } },
  ],
};

const lichenDark = {
  name: 'lichen-dark',
  type: 'dark',
  colors: {
    'editor.background': '#151A18',
    'editor.foreground': '#D2DAD2',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#849289', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'keyword.control', 'keyword.operator', 'keyword.other'], settings: { foreground: '#88B8A6' } },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#C9A873' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'], settings: { foreground: '#D29A7C' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#9DB6C0' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#B0C48C' } },
    { scope: ['entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name'], settings: { foreground: '#D29A7C' } },
    { scope: ['variable', 'variable.other', 'variable.parameter'], settings: { foreground: '#D2DAD2' } },
    { scope: ['punctuation', 'meta.brace'], settings: { foreground: '#A3ADA4' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#E38B8B' } },
  ],
};

export default defineConfig({
  site: 'https://xendr1a.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: {
      themes: { light: lichenLight, dark: lichenDark },
      wrap: true,
    },
  },
});
