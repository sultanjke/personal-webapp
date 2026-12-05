const { presetIcons, presetUno, transformerVariantGroup, defineConfig } = require('unocss')
const { presetRadix } = require('unocss-preset-radix-ui-colors')
const { rules, shortcuts } = require('./uno-rules.cjs')
const phIcons = require('@iconify-json/ph/icons.json')
const svgSpinnerIcons = require('@iconify-json/svg-spinners/icons.json')
const logoIcons = require('@iconify-json/logos/icons.json')

// Radix colour aliases: `base` for slate, etc. (written as bg-base1, c-accent11, ...)
const aliases = {
  accent: 'cyan',
  base: 'slate',
  success: 'jade',
  warning: 'amber',
  error: 'tomato',
  info: 'blue',
}

// The preset declares the aliases (--rx-base1: var(--rx-slate1)) on :root only, where they resolve to the page's
// theme, so an element with its own theme class (the project cards keep `dark-theme` on the light page) would
// inherit the page's values. Declared again on the theme classes, they follow the nearest theme.
const aliasSteps = Array.from({ length: 12 }, (_, i) => [`${i + 1}`, `${i + 1}A`]).flat()
const themeAliases = {
  getCSS: () =>
    `.dark-theme, .light-theme {${Object.entries(aliases)
      .flatMap(([alias, hue]) => aliasSteps.map((step) => `--rx-${alias}${step}: var(--rx-${hue}${step});`))
      .join('')}}`,
}

// The transform utilities (translate-*, rotate-*, scale-*, and the bf-i-* icons' scale and nudge) are all written as
// one transform list that also holds translateZ(), rotateX(), rotateY(), rotateZ() and scaleZ(), zero or not. Safari
// gives every element with a 3D transform function its own GPU layer, and the content painted over such an element
// then needs layers too: dozens of layers that, on iPhones, used up the tab's memory until Safari reloaded the page.
// The site uses no 3D transforms, so the 3D functions are dropped, which renders exactly the same.
const TRANSFORM_3D_FUNCTIONS = / (?:translateZ|rotateX|rotateY|rotateZ|scaleZ)\(var\(--un-[a-z-]+\)\)/g
const transformsIn2D = (util) => {
  for (const entry of util.entries) {
    if (entry[0] === 'transform' && typeof entry[1] === 'string') entry[1] = entry[1].replace(TRANSFORM_3D_FUNCTIONS, '')
  }
}

module.exports = defineConfig({
  rules,
  preflights: [themeAliases],
  postprocess: [transformsIn2D],
  shortcuts,
  theme: {
    color: {
      subdued: 'var(--rx-slate11)',
    },
    breakpoints: {
      xxs: '420px',
      xs: '480px',
      sm: '640px',
      md: '768px',
    },
  },
  transformers: [transformerVariantGroup()],
  presets: [
    // dark: / light: variants follow the theme class on <html> (components/header/ThemeToggle.tsx)
    presetUno({
      dark: { dark: '.dark-theme', light: '.light-theme' },
    }),
    presetIcons({
      collections: {
        ph: phIcons,
        'svg-spinners': svgSpinnerIcons,
        logos: logoIcons,
      },
    }),
    presetRadix({
      prefix: '--rx-',
      aliases,
      useP3Colors: true,
      // both themes: light scales on `:root, .light-theme`, dark ones on `.dark-theme` (the default class on <html>)
      safelist: ['cyan8A'],
    }),
  ],
})
