# Orchard test

A responsive React page built with Vite, TypeScript, and Sass.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The CMS-shaped page content is in `src/data/content.json`, with its structure
checked against TypeScript interfaces. The page blocks in `src/blocks/` are
composed from reusable components in `src/components/`. Gallery and card images
use the supplied WebP assets in `public/assets/`. Typography, colors, and
section spacing in `src/styles/_variables.scss` follow the values visible in the
supplied Zeplin recording. Responsive layouts use 320px, 768px, and 1280px
breakpoints.
